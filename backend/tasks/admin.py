from django.contrib import admin
from .models import Category, Task

# Register your models here.


class CategoryAdmin(admin.ModelAdmin):
    model = Category
    list_display = ("user", "name", "created_at", "updated_at")

    ordering = ("-created_at",)


class TaskAdmin(admin.ModelAdmin):
    model = Category
    list_display = ("user", "category", "title", "status",
                    "due_date", "created_at", "updated_at")

    ordering = ("-updated_at",)


admin.site.register(Category, CategoryAdmin)
admin.site.register(Task, TaskAdmin)
