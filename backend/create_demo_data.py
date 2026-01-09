"""
Script to create demo users and employees for testing.
Run this with: python manage.py shell < create_demo_data.py
"""

from users.models import User
from employees.models import Employee
from datetime import date, timedelta
from decimal import Decimal

# Create demo users
print("Creating demo users...")

# Delete existing demo users if they exist
User.objects.filter(username__in=['admin', 'hr']).delete()

# Create Admin user
admin = User.objects.create_user(
    username='admin',
    email='admin@company.com',
    password='admin123',
    role='ADMIN',
    first_name='Admin',
    last_name='User',
    is_staff=True,
    is_superuser=True
)
print(f"✓ Created Admin user: {admin.username}")

# Create HR user
hr = User.objects.create_user(
    username='hr',
    email='hr@company.com',
    password='hr123',
    role='HR',
    first_name='HR',
    last_name='Manager'
)
print(f"✓ Created HR user: {hr.username}")

# Create demo employees
print("\nCreating demo employees...")

# Delete existing employees
Employee.objects.all().delete()

employees_data = [
    {
        'employee_id': 'EMP001',
        'first_name': 'John',
        'last_name': 'Doe',
        'email': 'john.doe@company.com',
        'phone': '+1234567890',
        'department': 'ENGINEERING',
        'position': 'Senior Software Engineer',
        'hire_date': date.today() - timedelta(days=730),
        'salary': Decimal('95000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP002',
        'first_name': 'Jane',
        'last_name': 'Smith',
        'email': 'jane.smith@company.com',
        'phone': '+1234567891',
        'department': 'HR',
        'position': 'HR Manager',
        'hire_date': date.today() - timedelta(days=1095),
        'salary': Decimal('85000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP003',
        'first_name': 'Mike',
        'last_name': 'Johnson',
        'email': 'mike.johnson@company.com',
        'phone': '+1234567892',
        'department': 'SALES',
        'position': 'Sales Director',
        'hire_date': date.today() - timedelta(days=365),
        'salary': Decimal('110000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP004',
        'first_name': 'Sarah',
        'last_name': 'Williams',
        'email': 'sarah.williams@company.com',
        'phone': '+1234567893',
        'department': 'MARKETING',
        'position': 'Marketing Specialist',
        'hire_date': date.today() - timedelta(days=180),
        'salary': Decimal('70000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP005',
        'first_name': 'David',
        'last_name': 'Brown',
        'email': 'david.brown@company.com',
        'phone': '+1234567894',
        'department': 'ENGINEERING',
        'position': 'Software Engineer',
        'hire_date': date.today() - timedelta(days=90),
        'salary': Decimal('80000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP006',
        'first_name': 'Emily',
        'last_name': 'Davis',
        'email': 'emily.davis@company.com',
        'phone': '+1234567895',
        'department': 'FINANCE',
        'position': 'Financial Analyst',
        'hire_date': date.today() - timedelta(days=540),
        'salary': Decimal('75000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP007',
        'first_name': 'Robert',
        'last_name': 'Miller',
        'email': 'robert.miller@company.com',
        'phone': '+1234567896',
        'department': 'OPERATIONS',
        'position': 'Operations Manager',
        'hire_date': date.today() - timedelta(days=820),
        'salary': Decimal('90000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP008',
        'first_name': 'Lisa',
        'last_name': 'Anderson',
        'email': 'lisa.anderson@company.com',
        'phone': '+1234567897',
        'department': 'ENGINEERING',
        'position': 'DevOps Engineer',
        'hire_date': date.today() - timedelta(days=200),
        'salary': Decimal('88000.00'),
        'status': 'ON_LEAVE'
    },
    {
        'employee_id': 'EMP009',
        'first_name': 'James',
        'last_name': 'Wilson',
        'email': 'james.wilson@company.com',
        'phone': '+1234567898',
        'department': 'SALES',
        'position': 'Sales Representative',
        'hire_date': date.today() - timedelta(days=45),
        'salary': Decimal('65000.00'),
        'status': 'ACTIVE'
    },
    {
        'employee_id': 'EMP010',
        'first_name': 'Maria',
        'last_name': 'Garcia',
        'email': 'maria.garcia@company.com',
        'phone': '+1234567899',
        'department': 'HR',
        'position': 'HR Coordinator',
        'hire_date': date.today() - timedelta(days=600),
        'salary': Decimal('62000.00'),
        'status': 'INACTIVE'
    },
]

for emp_data in employees_data:
    employee = Employee.objects.create(**emp_data)
    print(f"✓ Created employee: {employee.full_name} ({employee.employee_id})")

print(f"\n✅ Successfully created {len(employees_data)} demo employees!")
print("\nDemo Credentials:")
print("Admin - username: admin, password: admin123")
print("HR    - username: hr, password: hr123")
