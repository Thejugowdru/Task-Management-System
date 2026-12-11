from .models import Category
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


class CategoryWithTaskCountSerializer(serializers.ModelSerializer):

    task_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "description",
            "task_count",
            "user",
            "created_at",
            "updated_at"
        ]

        read_only_fields = [
            "id",
            "name",
            "description",
            "task_count",
            "user",
            "created_at",
            "updated_at"
        ]

    def validate_name(self, value):
        user = self.context["request"].user

        queryset = Category.objects.filter(
            user=user,
            name__iexact=value
        )

        # Exclude current category during update
        if self.instance:
            queryset = queryset.exclude(
                pk=self.instance.pk
            )

        if queryset.exists():
            raise serializers.ValidationError(
                "You already have a category with this name."
            )

        return value


class TaskSerializer(serializers.ModelSerializer):

    category = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.none(),
        required=False,
        allow_null=True
    )

    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    class Meta:
        model = Task
        fields = "__all__"
        read_only_fields = [
            "id", "user", "created_at", "updated_at"
        ]

    def get_fields(self):
        fields = super().get_fields()

        request = self.context.get("request")

        if request and request.user.is_authenticated:
            fields["category"].queryset = Category.objects.filter(
                user=request.user
            )

        return fields

    def validate(self, attrs):
        user = self.context["request"].user

        title = attrs.get(
            "title",
            self.instance.title if self.instance else None
        )

        status = attrs.get(
            "status",
            self.instance.status if self.instance else Task.STATUS[0][0]
        )

        if status.casefold() != "completed":

            queryset = Task.objects.filter(
                user=user,
                title__iexact=title
            ).exclude(
                status__iexact="Completed"
            )

            if self.instance:
                queryset = queryset.exclude(pk=self.instance.pk)

            if queryset.exists():
                raise serializers.ValidationError({
                    "title": "You already have the same active task."
                })

        return attrs
