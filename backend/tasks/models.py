from django.db import models
from django.conf import settings
from django.db.models.functions import Lower
from django.db.models import Q


# Create your models here.
class Category(models.Model):
    user = models.ForeignKey(
        to=settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="categories"
    )
    name = models.CharField(max_length=100)
    description = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Category"
        verbose_name_plural = "Categories"

        constraints = [
            models.UniqueConstraint(
                'user',
                Lower('name'),
                name='unique_category_per_user'
            )
        ]

    def __str__(self):
        return f"{self.name}-{self.user}"


class Task(models.Model):
    STATUS = [
        ("Pending", "PENDING"),
        ("In Progress", "IN PROGRESS"),
        ("Completed", "COMPLETED")
    ]

    PRIORITY = [
        ("Low", "LOW"),
        ("Medium", "MEDIUM"),
        ("High", "HIGH")
    ]
    user = models.ForeignKey(
        to=settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="tasks"
    )
    category = models.ForeignKey(
        to=Category,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="tasks"
    )
    title = models.CharField(max_length=500)
    description = models.TextField(null=True, blank=True)
    status = models.CharField(
        choices=STATUS,
        max_length=15,
        default="Pending"
    )
    priority = models.CharField(
        choices=PRIORITY,
        max_length=8,
        default="Medium"
    )
    due_date = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Task"
        verbose_name_plural = "Tasks"
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                Lower("title"),
                "user",
                condition=~Q(status__iexact="Completed"),
                name="unique_active_task_title_per_user",
                violation_error_message="You already have an active task with this title."
            )
        ]
        indexes = [
            models.Index(
                fields=["user", "status"],
                name="task_user_status_idx"
            )
        ]

    def __str__(self):
        return f"{self.title}-{self.user}"
