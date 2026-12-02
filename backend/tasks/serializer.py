from rest_framework import serializers
from .models import Category, Task
from django.db.models import Q


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = "__all__"
        read_only_fields = ["user", "created_at", "updated_at"]

    def validate_name(self, value):
        user = self.context["request"].user

        queryset = Category.objects.filter(user=user, name__iexact=value)

        # During UPDATE, exclude the current category from the duplicate check.
        # Otherwise, the category will match itself and raise a duplicate error.
        # During CREATE, self.instance is None, so this condition is skipped.
        if self.instance:
            queryset = queryset.exclude(pk=self.instance.pk)

        if queryset.exists():
            raise serializers.ValidationError(
                "You already have a category with this name."
            )

        return value


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = "__all__"
        read_only_fields = ["id", "user", "created_at", "updated_at"]

    def validate_category(self, value):
        if value and value.user != self.context["request"].user:
            raise serializers.ValidationError(
                "You cannot assign another user's category."
            )

        return value

    def validate(self, attrs):
        user = self.context["request"].user

        # Get title from request or existing instance
        title = attrs.get(
            "title",
            self.instance.title if self.instance else None
        )

        # Get status from request or existing instance
        status = attrs.get(
            "status",
            self.instance.status if self.instance else Task.STATUS[0][0]
        )

        # Check duplicates only for active tasks
        if status.casefold() != "completed":

            queryset = Task.objects.filter(
                user=user,
                title__iexact=title
            ).exclude(
                status__iexact="Completed"
            )

            # Exclude current task during updates
            if self.instance:
                queryset = queryset.exclude(
                    pk=self.instance.pk
                )

            if queryset.exists():
                raise serializers.ValidationError({
                    "title": "You already have the same active task."
                })

        return attrs
