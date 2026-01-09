# Employee Management System

A full-stack 3-tier Employee Management System with role-based access control.

## Tech Stack

### Backend
- Django 5.0.1
- Django REST Framework
- JWT Authentication (djangorestframework-simplejwt)
- SQLite Database
- CORS enabled

### Frontend
- React 18
- Vite
- React Router v6
- Axios
- Modern CSS with Glassmorphism

## Features

### Authentication
- JWT-based authentication
- Role-based access control (Admin, HR, Employee)
- Token refresh mechanism
- Protected routes

### Employee Management
- **CRUD Operations**: Create, Read, Update, Delete employees
- **Role-based Permissions**:
  - Admin: Full access including salary field and delete permissions
  - HR: Create, read, update employees (no salary field, cannot delete)
- **Search & Filter**: Search by name/email/ID, filter by department and status
- **Validation**: Form validation on both frontend and backend

### Reports
- Employee summary statistics
- Department-wise breakdown
- Status distribution (Active, Inactive, On Leave)
- Visual analytics with charts

### UI/UX
- Modern dark theme with vibrant gradients
- Glassmorphism effects
- Smooth animations and transitions
- Responsive design
- Inter font (Google Fonts)
- Premium aesthetic design

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 18+ and npm (for frontend)

### Backend Setup

1. Create and activate virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
cd backend
pip install -r requirements.txt
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Create a superuser (Admin):
```bash
python manage.py createsuperuser
# Follow prompts to create admin user
```

5. Create demo users (optional):
```bash
python manage.py shell
```

Then run:
```python
from users.models import User
User.objects.create_user(username='admin', password='admin123', role='ADMIN', email='admin@example.com')
User.objects.create_user(username='hr', password='hr123', role='HR', email='hr@example.com')
exit()
```

6. Start Django server:
```bash
python manage.py runserver
```

Backend will run on `http://localhost:8000`

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### Access the Application

1. Open your browser and go to `http://localhost:5173`
2. Login with demo credentials:
   - **Admin**: username: `admin`, password: `admin123`
   - **HR**: username: `hr`, password: `hr123`

## API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/register/` - User registration
- `GET /api/auth/profile/` - Get user profile
- `POST /api/auth/token/refresh/` - Refresh JWT token

### Employees
- `GET /api/employees/` - List all employees
- `POST /api/employees/` - Create employee (Admin, HR)
- `GET /api/employees/{id}/` - Get employee details
- `PUT /api/employees/{id}/` - Update employee (Admin, HR)
- `DELETE /api/employees/{id}/` - Delete employee (Admin only)
- `GET /api/employees/summary/` - Get employee summary statistics
- `GET /api/employees/department_report/` - Get department-wise report

### Admin Panel
Access Django admin at `http://localhost:8000/admin` with superuser credentials.

## Project Structure

```
employee-management-system/
├── backend/
│   ├── config/              # Django settings
│   │   ├── settings.py
│   │   └── urls.py
│   ├── users/               # User authentication app
│   │   ├── models.py        # Custom User model with roles
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── employees/           # Employee management app
│   │   ├── models.py        # Employee model
│   │   ├── serializers.py   # Role-based serializers
│   │   ├── views.py         # CRUD ViewSet
│   │   ├── permissions.py   # Custom permissions
│   │   └── urls.py
│   ├── manage.py
│   ├── requirements.txt
│   └── db.sqlite3
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   └── Navbar.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   └── Reports.jsx
│   │   ├── context/         # React context
│   │   │   └── AuthContext.jsx
│   │   ├── services/        # API service layer
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css        # Design system
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Role-Based Access Control

### Admin
- Full CRUD on all employees
- Can view and edit salary field
- Can delete employees
- Access to all reports

### HR
- Create new employees
- Read all employee data (except salary)
- Update employee information (except salary)
- Cannot delete employees
- Access to all reports

### Employee (Future)
- View own profile only

## Database Schema

### User Model
- username, email, password (hashed)
- role (ADMIN, HR, EMPLOYEE)
- first_name, last_name
- Timestamps

### Employee Model
- employee_id (unique)
- first_name, last_name
- email (unique), phone
- department (choices), position
- hire_date
- salary (visible to Admin only)
- status (ACTIVE, INACTIVE, ON_LEAVE)
- Timestamps

## Development Notes

- SQLite is used for local development (easily switchable to PostgreSQL/MySQL)
- CORS is configured for `localhost:5173` and `localhost:3000`
- JWT tokens expire after 1 hour; refresh tokens after 7 days
- All API endpoints require authentication except login/register

## Future Enhancements

- Employee role with limited self-service
- File upload for employee documents
- Advanced reporting with charts
- Email notifications
- Audit logs
- Docker containerization
- CI/CD pipeline
- Production deployment guides

## License

MIT License
