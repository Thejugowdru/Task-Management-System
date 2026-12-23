from django.urls import path, include
from .views import CategoriesView, CategoryDetailView, TasksViewSet, CategoryListView, DashboardSummaryView
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register("", TasksViewSet, basename="tasks")

urlpatterns = [
    path("dashboard-summary/", DashboardSummaryView.as_view(), name="dashboard_summary"),
    path("categories/", CategoriesView.as_view()),
    path("category/<int:pk>/", CategoryDetailView.as_view()),
    path("categories-with-task-count/", CategoryListView.as_view()),
    path("", include(router.urls)),
]
