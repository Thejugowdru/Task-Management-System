from django.db import IntegrityError, transaction
from django.db.models import Count, F

from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics, viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .filters import TaskFilter
from .models import Category, Task
from .pagination import CustomPagination
from .serializer import (
    CategorySerializer,
    CategoryWithTaskCountSerializer,
    TaskSerializer,
)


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
    filterset_class = TaskFilter
    filter_backends = [DjangoFilterBackend,
                       filters.SearchFilter, filters.OrderingFilter]

    search_fields = ["title", "description", "category__name"]
    ordering_fields = ["title", "status", "priority",
                       "due_date", "created_at", "updated_at"]
    ordering = ["-created_at"]

    def get_queryset(self):
        return Task.objects.filter(user=self.request.user).select_related("category")

    def perform_create(self, serializer):
        try:
            with transaction.atomic():
                serializer.save(user=self.request.user)
        except IntegrityError:
            raise ValidationError(
                {"title": "You already have an active task with this title."})

    def perform_update(self, serializer):
        try:
            with transaction.atomic():
                serializer.save()
        except IntegrityError:
            raise ValidationError(
                {"title": "You already have an active task with this title."})


class CategoryListView(ListAPIView):
    serializer_class = CategoryWithTaskCountSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = CustomPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "description"]

    def get_queryset(self):
        return Category.objects.filter(
            user=self.request.user
        ).annotate(task_count=Count("tasks"))


class DashboardSummaryView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        queryset = Task.objects.filter(user=request.user)
        high_priority = (
            queryset.filter(priority="High")
            .exclude(status="Completed")
            .select_related("category")
            .order_by(F("due_date").asc(nulls_last=True), "-created_at")[:5]
        )
        return Response({
            "total_tasks": queryset.count(),
            "completed": queryset.filter(status="Completed").count(),
            "pending": queryset.filter(status="Pending").count(),
            "in_progress": queryset.filter(status="In Progress").count(),
            "high_priority_tasks": TaskSerializer(
                high_priority, many=True, context={"request": request}
            ).data,
        })
