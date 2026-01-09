from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Q
from .models import Employee
from .serializers import EmployeeSerializer, EmployeeListSerializer
from .permissions import IsAdminOrHR, IsAdmin


class EmployeeViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Employee CRUD operations with role-based access control.
    Admin: Full access with salary field
    HR: Limited access without salary field, cannot delete
    """
    queryset = Employee.objects.all()
    permission_classes = [IsAdminOrHR]
    
    def get_serializer_class(self):
        """
        Return appropriate serializer based on user role.
        """
        if self.request.user.is_admin:
            return EmployeeSerializer
        return EmployeeListSerializer
    
    def destroy(self, request, *args, **kwargs):
        """
        Override destroy to ensure only Admin can delete.
        """
        if not request.user.is_admin:
            return Response(
                {'error': 'Only Admin users can delete employees.'},
                status=status.HTTP_403_FORBIDDEN
            )
        return super().destroy(request, *args, **kwargs)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAdminOrHR])
    def summary(self, request):
        """
        Get employee summary statistics.
        """
        total_employees = Employee.objects.count()
        active_employees = Employee.objects.filter(status='ACTIVE').count()
        inactive_employees = Employee.objects.filter(status='INACTIVE').count()
        on_leave_employees = Employee.objects.filter(status='ON_LEAVE').count()
        
        department_stats = Employee.objects.values('department').annotate(
            count=Count('id')
        ).order_by('-count')
        
        return Response({
            'total_employees': total_employees,
            'active_employees': active_employees,
            'inactive_employees': inactive_employees,
            'on_leave_employees': on_leave_employees,
            'department_breakdown': department_stats
        })
    
    @action(detail=False, methods=['get'], permission_classes=[IsAdminOrHR])
    def department_report(self, request):
        """
        Get department-wise employee report.
        """
        departments = Employee.objects.values('department').annotate(
            total=Count('id'),
            active=Count('id', filter=Q(status='ACTIVE')),
            inactive=Count('id', filter=Q(status='INACTIVE')),
            on_leave=Count('id', filter=Q(status='ON_LEAVE'))
        ).order_by('department')
        
        return Response(list(departments))
