from django.urls import path, include
from .views import CategoriesView, CategoryDetailView, TasksViewSet
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register("tasks", TasksViewSet, basename="tasks")

urlpatterns = [
    path("categories/", CategoriesView.as_view()),
    path("category/<int:pk>/", CategoryDetailView.as_view()),
    path("", include(router.urls)),
]
