import django_filters

from .models import Task


class TaskFilter(django_filters.FilterSet):
    status = django_filters.CharFilter(field_name="status", lookup_expr="iexact")
    priority = django_filters.CharFilter(field_name="priority", lookup_expr="iexact")
    category = django_filters.NumberFilter(field_name="category_id")
    due_date_after = django_filters.DateFilter(field_name="due_date", lookup_expr="date__gte")
    due_date_before = django_filters.DateFilter(field_name="due_date", lookup_expr="date__lte")

    class Meta:
        model = Task
        fields = ["status", "priority", "category", "due_date_after", "due_date_before"]
