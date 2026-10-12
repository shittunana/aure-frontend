from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """
    Our own version of Django's built-in User.
    We add full_name and date_of_birth (from the signup form spec),
    and we make email the thing people log in with instead of a username.
    """
    email = models.EmailField(unique=True)
    full_name = models.CharField(max_length=255)
    date_of_birth = models.DateField(null=True, blank=True)

    # Google sign-in: if the user signs up with Google, we store their
    # Google account id here so we can recognise them next time.
    google_id = models.CharField(max_length=255, blank=True, null=True, unique=True)

    USERNAME_FIELD = 'email'       # log in with email, not "username"
    REQUIRED_FIELDS = ['username']  # Django still wants a username internally

    def __str__(self):
        return self.email


class PasswordResetToken(models.Model):
    """
    When a user requests 'forgot password', we create one of these.
    The reset link emailed to them contains this token.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reset_tokens')
    token = models.CharField(max_length=255, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    used = models.BooleanField(default=False)
