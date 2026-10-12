import uuid
from datetime import timedelta

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.core.mail import send_mail
from django.utils import timezone
from rest_framework import status, generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from .models import PasswordResetToken
from .serializers import SignupSerializer, UserSerializer, ChangePasswordSerializer

User = get_user_model()


def tokens_for_user(user):
    """Creates the login tokens React will store to prove 'this user is logged in'."""
    refresh = RefreshToken.for_user(user)
    return {'access': str(refresh.access_token), 'refresh': str(refresh)}


class SignupView(generics.CreateAPIView):
    """POST /api/auth/signup/"""
    serializer_class = SignupSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response({
            'user': UserSerializer(user).data,
            'tokens': tokens_for_user(user),
        }, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    """POST /api/auth/login/  -- expects {email, password}"""
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'detail': 'Invalid email or password.'}, status=400)

        if not user.check_password(password):
            return Response({'detail': 'Invalid email or password.'}, status=400)

        return Response({
            'user': UserSerializer(user).data,
            'tokens': tokens_for_user(user),
        })


class ForgotPasswordView(APIView):
    """POST /api/auth/forgot-password/ -- expects {email}. Sends a reset link."""
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            # We don't reveal whether the email exists, for security.
            return Response({'detail': 'If that email exists, a reset link has been sent.'})

        token = uuid.uuid4().hex
        PasswordResetToken.objects.create(user=user, token=token)

        frontend_url = getattr(settings, 'FRONTEND_URL', 'http://localhost:3000')
        reset_link = f"{frontend_url}/reset-password/{token}"

        send_mail(
            subject='Reset your AURE password',
            message=f'Click here to reset your password: {reset_link}',
            from_email=None,
            recipient_list=[email],
            fail_silently=True,
        )
        return Response({'detail': 'If that email exists, a reset link has been sent.'})


class ResetPasswordView(APIView):
    """POST /api/auth/reset-password/ -- expects {token, new_password}."""
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        token = request.data.get('token')
        new_password = request.data.get('new_password')

        if not token or not new_password:
            return Response({'detail': 'Both token and new_password are required.'}, status=400)

        try:
            reset = PasswordResetToken.objects.select_related('user').get(token=token, used=False)
        except PasswordResetToken.DoesNotExist:
            return Response({'detail': 'This reset link is invalid or has already been used.'}, status=400)

        # Reset links stop working after 1 hour.
        if timezone.now() - reset.created_at > timedelta(hours=1):
            return Response({'detail': 'This reset link has expired.'}, status=400)

        # Same password rules as signup (length, not too common, etc.)
        try:
            validate_password(new_password, user=reset.user)
        except DjangoValidationError as error:
            return Response({'new_password': list(error.messages)}, status=400)

        reset.user.set_password(new_password)
        reset.user.save()
        reset.used = True
        reset.save()

        return Response({'detail': 'Password reset successfully. You can now log in.'})


class GoogleAuthView(APIView):
    """
    POST /api/auth/google/ -- expects {token} (the token Google's login
    button gives the frontend). NOTE: this is a placeholder -- it defines
    the shape of the endpoint, but verifying the Google token requires a
    Google Client ID/Secret we'll add once you have Google credentials.
    """
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        return Response(
            {'detail': 'Google login endpoint is set up but not yet connected to Google credentials.'},
            status=501,
        )


class MeView(generics.RetrieveUpdateAPIView):
    """GET/PATCH /api/account/ -- view or update the logged-in user's own details."""
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user


class ChangePasswordView(APIView):
    """POST /api/account/change-password/"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = request.user

        if not user.check_password(serializer.validated_data['old_password']):
            return Response({'old_password': 'Current password is incorrect.'}, status=400)

        user.set_password(serializer.validated_data['new_password'])
        user.save()
        return Response({'detail': 'Password updated successfully.'})
