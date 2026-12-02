from rest_framework.exceptions import ValidationError
from django.db import IntegrityError, transaction
from .serializer import CategorySerializer, TaskSerializer
from .models import Category, Task
from rest_framework import generics, viewsets
from rest_framework.permissions import IsAuthenticated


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
