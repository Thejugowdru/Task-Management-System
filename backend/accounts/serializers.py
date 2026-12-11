from rest_framework import serializers
from .models import User


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["email", "first_name", "last_name",
                  "password", "confirm_password"]

    # FIELD-LEVEL VALIDATION
    # validate_<field_name>() is automatically called when DRF validates the specified field.
    # Here, validate_password() validates only the password field.
    def validate_password(self, value):
        confirm_password = self.initial_data.get("confirm_password")
        if len(value) < 8:
            raise serializers.ValidationError(
                "Password must contain at least 8 characters."
            )
        return value

    def validate_confirm_password(self, value):
        password = self.initial_data.get("password")
        if password != value:
            raise serializers.ValidationError(
                "Passwords do not match."
            )
        return value

    # This method is automatically called when serializer.save()
    # executes after successful validation.
    def create(self, validated_data):
        validated_data.pop("confirm_password")
        return User.objects.create_user(**validated_data)


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
