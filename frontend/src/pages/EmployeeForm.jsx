import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { employeeAPI } from '../services/api';
import Navbar from '../components/Navbar';

const EmployeeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAdmin } = useAuth();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        employee_id: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        department: 'ENGINEERING',
        position: '',
        hire_date: '',
        salary: '',
        status: 'ACTIVE',
    });

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isEdit) {
            fetchEmployee();
        }
    }, [id]);

    const fetchEmployee = async () => {
        try {
            const response = await employeeAPI.getById(id);
            setFormData(response.data);
        } catch (error) {
            console.error('Failed to fetch employee:', error);
            alert('Failed to load employee data');
            navigate('/employees');
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.employee_id) newErrors.employee_id = 'Employee ID is required';
        if (!formData.first_name) newErrors.first_name = 'First name is required';
        if (!formData.last_name) newErrors.last_name = 'Last name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.position) newErrors.position = 'Position is required';
        if (!formData.hire_date) newErrors.hire_date = 'Hire date is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        setLoading(true);

        try {
            if (isEdit) {
                await employeeAPI.update(id, formData);
            } else {
                await employeeAPI.create(formData);
            }
            navigate('/employees');
        } catch (error) {
            console.error('Failed to save employee:', error);
            alert(error.response?.data?.detail || 'Failed to save employee');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <div className="container container-sm" style={styles.container}>
                <div className="fade-in">
                    <div style={styles.header}>
                        <h1>{isEdit ? 'Edit Employee' : 'Add New Employee'}</h1>
                        <p style={styles.subtitle}>
                            {isEdit ? 'Update employee information' : 'Enter employee details'}
                        </p>
                    </div>

                    <div className="card">
                        <form onSubmit={handleSubmit}>
                            <div style={styles.row}>
                                <div className="form-group">
                                    <label htmlFor="employee_id" className="form-label">
                                        Employee ID *
                                    </label>
                                    <input
                                        id="employee_id"
                                        name="employee_id"
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., EMP001"
                                        value={formData.employee_id}
                                        onChange={handleChange}
                                        disabled={isEdit}
                                    />
                                    {errors.employee_id && <div className="form-error">{errors.employee_id}</div>}
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div className="form-group">
                                    <label htmlFor="first_name" className="form-label">
                                        First Name *
                                    </label>
                                    <input
                                        id="first_name"
                                        name="first_name"
                                        type="text"
                                        className="form-input"
                                        placeholder="John"
                                        value={formData.first_name}
                                        onChange={handleChange}
                                    />
                                    {errors.first_name && <div className="form-error">{errors.first_name}</div>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="last_name" className="form-label">
                                        Last Name *
                                    </label>
                                    <input
                                        id="last_name"
                                        name="last_name"
                                        type="text"
                                        className="form-input"
                                        placeholder="Doe"
                                        value={formData.last_name}
                                        onChange={handleChange}
                                    />
                                    {errors.last_name && <div className="form-error">{errors.last_name}</div>}
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">
                                        Email *
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        className="form-input"
                                        placeholder="john.doe@company.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && <div className="form-error">{errors.email}</div>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone" className="form-label">
                                        Phone
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        className="form-input"
                                        placeholder="+1234567890"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div className="form-group">
                                    <label htmlFor="department" className="form-label">
                                        Department *
                                    </label>
                                    <select
                                        id="department"
                                        name="department"
                                        className="form-select"
                                        value={formData.department}
                                        onChange={handleChange}
                                    >
                                        <option value="ENGINEERING">Engineering</option>
                                        <option value="HR">Human Resources</option>
                                        <option value="SALES">Sales</option>
                                        <option value="MARKETING">Marketing</option>
                                        <option value="FINANCE">Finance</option>
                                        <option value="OPERATIONS">Operations</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="position" className="form-label">
                                        Position *
                                    </label>
                                    <input
                                        id="position"
                                        name="position"
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., Software Engineer"
                                        value={formData.position}
                                        onChange={handleChange}
                                    />
                                    {errors.position && <div className="form-error">{errors.position}</div>}
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div className="form-group">
                                    <label htmlFor="hire_date" className="form-label">
                                        Hire Date *
                                    </label>
                                    <input
                                        id="hire_date"
                                        name="hire_date"
                                        type="date"
                                        className="form-input"
                                        value={formData.hire_date}
                                        onChange={handleChange}
                                    />
                                    {errors.hire_date && <div className="form-error">{errors.hire_date}</div>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="status" className="form-label">
                                        Status *
                                    </label>
                                    <select
                                        id="status"
                                        name="status"
                                        className="form-select"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option value="ACTIVE">Active</option>
                                        <option value="INACTIVE">Inactive</option>
                                        <option value="ON_LEAVE">On Leave</option>
                                    </select>
                                </div>
                            </div>

                            {isAdmin() && (
                                <div className="form-group">
                                    <label htmlFor="salary" className="form-label">
                                        Salary (Admin only)
                                    </label>
                                    <input
                                        id="salary"
                                        name="salary"
                                        type="number"
                                        step="0.01"
                                        className="form-input"
                                        placeholder="e.g., 75000.00"
                                        value={formData.salary}
                                        onChange={handleChange}
                                    />
                                </div>
                            )}

                            <div style={styles.actions}>
                                <button
                                    type="button"
                                    onClick={() => navigate('/employees')}
                                    className="btn btn-secondary"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                >
                                    {loading ? 'Saving...' : isEdit ? 'Update Employee' : 'Add Employee'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

const styles = {
    container: {
        paddingTop: '2rem',
        paddingBottom: '4rem',
    },
    header: {
        marginBottom: '2rem',
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.125rem',
    },
    row: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1rem',
    },
    actions: {
        display: 'flex',
        gap: '1rem',
        justifyContent: 'flex-end',
        marginTop: '2rem',
    },
};

export default EmployeeForm;
