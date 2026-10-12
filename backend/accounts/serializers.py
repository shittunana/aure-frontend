from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

User = get_user_model()


class SignupSerializer(serializers.ModelSerializer):
    """
    Turns the signup form data (full name, email, DOB, password, confirm
    password) into a new User. 'confirm_password' isn't a real field on
    the User model -- it only exists here to check the two passwords match.
    """
    password = serializers.CharField(write_only=True, validators=[validate_password])
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['full_name', 'email', 'date_of_birth', 'password', 'confirm_password']

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({'confirm_password': "Passwords do not match."})
        return data

    def create(self, validated_data):
        validated_data.pop('confirm_password')

        # username isn't in the AURE signup form, so we generate one from the email.
        # If that username is already taken, we add a number: ada, ada1, ada2, ...
        base_username = validated_data['email'].split('@')[0]
        username = base_username
        counter = 1
        while User.objects.filter(username=username).exists():
            username = f"{base_username}{counter}"
            counter += 1

        user = User(
            email=validated_data['email'],
            full_name=validated_data['full_name'],
            date_of_birth=validated_data.get('date_of_birth'),
            username=username,
        )
        user.set_password(validated_data['password'])
        user.save()
        return user


class UserSerializer(serializers.ModelSerializer):
    """Used to show/update account details on /account and /account/settings."""
    class Meta:
        model = User
        fields = ['id', 'full_name', 'email', 'date_of_birth']
        read_only_fields = ['id']


class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True, validators=[validate_password])