import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { employeeAPI } from '../services/api';
import Navbar from '../components/Navbar';

const EmployeeList = () => {
    const { isAdmin } = useAuth();
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await employeeAPI.getAll();
            setEmployees(response.data.results || response.data);
        } catch (error) {
            console.error('Failed to fetch employees:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this employee?')) {
            return;
        }

        try {
            await employeeAPI.delete(id);
            setEmployees(employees.filter((emp) => emp.id !== id));
        } catch (error) {
            alert('Failed to delete employee. Only Admin can delete.');
        }
    };

    const getStatusBadge = (status) => {
        const badgeClass = {
            ACTIVE: 'badge-success',
            INACTIVE: 'badge-danger',
            ON_LEAVE: 'badge-warning',
        }[status];

        return <span className={`badge ${badgeClass}`}>{status.replace('_', ' ')}</span>;
    };

    const filteredEmployees = employees.filter((emp) => {
        const matchesSearch =
            emp.first_name.toLowerCase().includes(search.toLowerCase()) ||
            emp.last_name.toLowerCase().includes(search.toLowerCase()) ||
            emp.email.toLowerCase().includes(search.toLowerCase()) ||
            emp.employee_id.toLowerCase().includes(search.toLowerCase());

        const matchesDepartment = !departmentFilter || emp.department === departmentFilter;
        const matchesStatus = !statusFilter || emp.status === statusFilter;

        return matchesSearch && matchesDepartment && matchesStatus;
    });

    if (loading) {
        return (
            <>
                <Navbar />
                <div style={styles.loading}>
                    <div className="spinner"></div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container" style={styles.container}>
                <div style={styles.header} className="fade-in">
                    <div>
                        <h1>Employees</h1>
                        <p style={styles.subtitle}>Manage employee records and information</p>
                    </div>
                    <Link to="/employees/new" className="btn btn-primary">
                        + Add Employee
                    </Link>
                </div>

                <div className="card" style={styles.filters}>
                    <div style={styles.filterGrid}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label htmlFor="search" className="form-label">Search</label>
                            <input
                                id="search"
                                type="text"
                                className="form-input"
                                placeholder="Search by name, email, or ID..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label htmlFor="department" className="form-label">Department</label>
                            <select
                                id="department"
                                className="form-select"
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                            >
                                <option value="">All Departments</option>
                                <option value="ENGINEERING">Engineering</option>
                                <option value="HR">Human Resources</option>
                                <option value="SALES">Sales</option>
                                <option value="MARKETING">Marketing</option>
                                <option value="FINANCE">Finance</option>
                                <option value="OPERATIONS">Operations</option>
                            </select>
                        </div>

                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label htmlFor="status" className="form-label">Status</label>
                            <select
                                id="status"
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="">All Status</option>
                                <option value="ACTIVE">Active</option>
                                <option value="INACTIVE">Inactive</option>
                                <option value="ON_LEAVE">On Leave</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="table-container fade-in">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Position</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmployees.length === 0 ? (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                                        No employees found
                                    </td>
                                </tr>
                            ) : (
                                filteredEmployees.map((employee) => (
                                    <tr key={employee.id}>
                                        <td>{employee.employee_id}</td>
                                        <td style={{ fontWeight: 500 }}>{employee.full_name}</td>
                                        <td>{employee.email}</td>
                                        <td>{employee.department}</td>
                                        <td>{employee.position}</td>
                                        <td>{getStatusBadge(employee.status)}</td>
                                        <td>
                                            <div style={styles.actions}>
                                                <Link
                                                    to={`/employees/${employee.id}`}
                                                    className="btn btn-secondary btn-sm"
                                                >
                                                    View
                                                </Link>
                                                <Link
                                                    to={`/employees/${employee.id}/edit`}
                                                    className="btn btn-secondary btn-sm"
                                                >
                                                    Edit
                                                </Link>
                                                {isAdmin() && (
                                                    <button
                                                        onClick={() => handleDelete(employee.id)}
                                                        className="btn btn-danger btn-sm"
                                                    >
                                                        Delete
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div style={styles.summary}>
                    Showing {filteredEmployees.length} of {employees.length} employees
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
    loading: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.125rem',
    },
    filters: {
        marginBottom: '2rem',
    },
    filterGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem',
    },
    actions: {
        display: 'flex',
        gap: '0.5rem',
    },
    summary: {
        marginTop: '1rem',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        fontSize: '0.875rem',
    },
};

export default EmployeeList;
