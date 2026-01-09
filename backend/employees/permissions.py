from rest_framework import permissions


class IsAdmin(permissions.BasePermission):
    """
    Permission class to allow only Admin users.
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_admin


class IsAdminOrHR(permissions.BasePermission):
    """
    Permission class to allow Admin and HR users.
    """
    def has_permission(self, request, view):
        return (request.user and request.user.is_authenticated and 
                (request.user.is_admin or request.user.is_hr))
    
    def has_object_permission(self, request, view, obj):
        # DELETE is only allowed for Admin
        if request.method == 'DELETE':
            return request.user.is_admin
        return request.user.is_admin or request.user.is_hr
