from rest_framework import serializers
from .models import Employee


class EmployeeSerializer(serializers.ModelSerializer):
    """
    Full employee serializer with all fields (for Admin).
    """
    full_name = serializers.ReadOnlyField()
    
    class Meta:
        model = Employee
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']


class EmployeeListSerializer(serializers.ModelSerializer):
    """
    Limited employee serializer without salary (for HR).
    """
    full_name = serializers.ReadOnlyField()
    department_display = serializers.CharField(source='get_department_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = Employee
        exclude = ['salary']
        read_only_fields = ['created_at', 'updated_at']
