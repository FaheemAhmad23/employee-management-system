import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { employeeAPI } from '../services/api';
import Navbar from '../components/Navbar';

const Dashboard = () => {
    const { user } = useAuth();
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSummary();
    }, []);

    const fetchSummary = async () => {
        try {
            const response = await employeeAPI.getSummary();
            setSummary(response.data);
        } catch (error) {
            console.error('Failed to fetch summary:', error);
        } finally {
            setLoading(false);
        }
    };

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
                        <h1>Dashboard</h1>
                        <p style={styles.subtitle}>
                            Welcome back, <strong>{user?.first_name || user?.username}</strong>
                        </p>
                    </div>
                    <Link to="/employees/new" className="btn btn-primary">
                        + Add Employee
                    </Link>
                </div>

                <div className="grid grid-cols-4" style={styles.stats}>
                    <div className="stat-card fade-in">
                        <div className="stat-value">{summary?.total_employees || 0}</div>
                        <div className="stat-label">Total Employees</div>
                    </div>

                    <div className="stat-card fade-in">
                        <div className="stat-value" style={{ color: 'var(--success)' }}>
                            {summary?.active_employees || 0}
                        </div>
                        <div className="stat-label">Active</div>
                    </div>

                    <div className="stat-card fade-in">
                        <div className="stat-value" style={{ color: 'var(--warning)' }}>
                            {summary?.on_leave_employees || 0}
                        </div>
                        <div className="stat-label">On Leave</div>
                    </div>

                    <div className="stat-card fade-in">
                        <div className="stat-value" style={{ color: 'var(--danger)' }}>
                            {summary?.inactive_employees || 0}
                        </div>
                        <div className="stat-label">Inactive</div>
                    </div>
                </div>

                <div className="card fade-in" style={styles.departmentCard}>
                    <h3 style={styles.cardTitle}>Department Breakdown</h3>
                    <div style={styles.departments}>
                        {summary?.department_breakdown?.map((dept, index) => (
                            <div key={index} style={styles.deptItem}>
                                <div style={styles.deptInfo}>
                                    <span style={styles.deptName}>{dept.department}</span>
                                    <span className="badge badge-primary">{dept.count}</span>
                                </div>
                                <div style={styles.progressBar}>
                                    <div
                                        style={{
                                            ...styles.progress,
                                            width: `${(dept.count / summary.total_employees) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2" style={styles.actions}>
                    <Link to="/employees" className="card" style={styles.actionCard}>
                        <div style={styles.actionIcon}>📋</div>
                        <h4>View All Employees</h4>
                        <p style={styles.actionDesc}>
                            Browse and manage employee records
                        </p>
                    </Link>

                    <Link to="/reports" className="card" style={styles.actionCard}>
                        <div style={styles.actionIcon}>📊</div>
                        <h4>Generate Reports</h4>
                        <p style={styles.actionDesc}>
                            View department and status reports
                        </p>
                    </Link>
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
    stats: {
        marginBottom: '2rem',
    },
    departmentCard: {
        marginBottom: '2rem',
    },
    cardTitle: {
        marginBottom: '1.5rem',
    },
    departments: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    deptItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    deptInfo: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    deptName: {
        fontWeight: 500,
    },
    progressBar: {
        height: '8px',
        background: 'var(--surface-light)',
        borderRadius: '9999px',
        overflow: 'hidden',
    },
    progress: {
        height: '100%',
        background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)',
        transition: 'width var(--transition-slow)',
    },
    actions: {
        marginTop: '2rem',
    },
    actionCard: {
        textAlign: 'center',
        textDecoration: 'none',
        cursor: 'pointer',
    },
    actionIcon: {
        fontSize: '3rem',
        marginBottom: '1rem',
    },
    actionDesc: {
        fontSize: '0.875rem',
        marginTop: '0.5rem',
    },
};

export default Dashboard;
