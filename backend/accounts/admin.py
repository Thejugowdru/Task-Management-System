from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


class CustomUserAdmin(UserAdmin):
    model = User
    list_display = (
        'email', 'first_name', 'last_name',
        'is_active', 'is_staff', 'is_superuser', 'last_login'
    )

    ordering = ('email',)

    # Search users using email and name fields.
    search_fields = ('email', 'first_name', 'last_name')

    # Filter users based on account permissions and status.
    list_filter = ('is_active', 'is_staff', 'is_superuser')

    # Fields displayed when adding a new user.
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': (
                'email',
                'first_name',
                'last_name',
                'password1',
                'password2',
            ),
        }),
    )

    # Fields displayed when viewing or editing a user.
    fieldsets = (
        ('Personal Information', {
            'fields': ('email', 'first_name', 'last_name', 'profile_photo')
        }),

        ('Permissions', {
            'fields': ('is_active', 'is_staff', 'is_superuser')
        }),

        ('Important Dates', {
            'fields': ('last_login',)
        }),
    )


admin.site.register(User, CustomUserAdmin)
