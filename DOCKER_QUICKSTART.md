# Employee Management System - Docker Quick Start

## Prerequisites
**Docker Desktop must be installed**

For macOS:
```bash
# Install Docker Desktop
brew install --cask docker

# OR download from: https://www.docker.com/products/docker-desktop
```

## Quick Start (Without Docker - Local Development)

If you don't have Docker installed, run locally:

```bash
# Backend
cd backend
source ../venv/bin/activate
python manage.py runserver

# Frontend (in a new terminal)
cd frontend
npm install
npm run dev
```

## Docker Deployment (Once Docker is Installed)

### 1. Start All Services

```bash
docker-compose up -d
```

### 2. Initialize Database

```bash
# Wait for services to start (30 seconds)
sleep 30

# Run migrations
docker-compose exec backend python manage.py migrate

# Create demo data
docker-compose exec backend python manage.py shell <<EOF
from users.models import User
from employees.models import Employee
from datetime import date
from decimal import Decimal

# Create users
User.objects.filter(username__in=['admin', 'hr']).delete()
admin = User.objects.create_user(username='admin', password='admin123', role='ADMIN', email='admin@company.com', is_staff=True, is_superuser=True)
hr = User.objects.create_user(username='hr', password='hr123', role='HR', email='hr@company.com')

# Create sample employee
Employee.objects.create(
    employee_id='EMP001',
    first_name='John',
    last_name='Doe',
    email='john.doe@company.com',
    department='ENGINEERING',
    position='Software Engineer',
    hire_date=date.today(),
    salary=Decimal('80000'),
    status='ACTIVE'
)

print("Demo data created successfully!")
EOF
```

### 3. Access Application

- Frontend: http://localhost
- Backend API: http://localhost:8000/api
- Admin: http://localhost:8000/admin

Login: `admin` / `admin123`

### Common Commands

```bash
# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Restart services
docker-compose restart

# Remove everything (including data)
docker-compose down -v
```

### Troubleshooting

**Port already in use:**
```bash
# Find and kill process on port 80
sudo lsof -i :80
sudo kill -9 <PID>

# Or use different port
docker-compose up -d --scale frontend=0
```

**Build errors:**
```bash
# Rebuild containers
docker-compose build --no-cache
docker-compose up -d
```
