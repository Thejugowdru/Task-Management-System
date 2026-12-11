from rest_framework.exceptions import ValidationError
from django.db import IntegrityError, transaction
from .serializer import CategorySerializer, TaskSerializer, CategoryWithTaskCountSerializer
from .models import Category, Task
from rest_framework import generics, viewsets
from rest_framework.permissions import IsAuthenticated
from .pagination import CustomPagination
from django.db.models import Count
from rest_framework.generics import ListAPIView

# Create your views here.


class CategoriesView(generics.ListCreateAPIView):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user)


class TasksViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = CustomPagination

    def get_queryset(self):
        return Task.objects.filter(
            user=self.request.user
        )

    def perform_create(self, serializer):
        try:
            with transaction.atomic():
                serializer.save(user=self.request.user)

        except IntegrityError:
            raise ValidationError({
                "title": "You already have an active task with this title."
            })

    def perform_update(self, serializer):
        try:
            with transaction.atomic():
                serializer.save()

        except IntegrityError:
            raise ValidationError({
                "title": "You already have an active task with this title."
            })


class CategoryListView(ListAPIView):
    serializer_class = CategoryWithTaskCountSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = CustomPagination

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user).annotate(
            task_count=Count("tasks")
        )
