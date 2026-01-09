import { useState, useEffect } from 'react';
import { employeeAPI } from '../services/api';
import Navbar from '../components/Navbar';

const Reports = () => {
    const [summary, setSummary] = useState(null);
    const [departmentReport, setDepartmentReport] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const [summaryRes, deptRes] = await Promise.all([
                employeeAPI.getSummary(),
                employeeAPI.getDepartmentReport(),
            ]);

            setSummary(summaryRes.data);
            setDepartmentReport(deptRes.data);
        } catch (error) {
            console.error('Failed to fetch reports:', error);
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
                        <h1>Reports</h1>
                        <p style={styles.subtitle}>Employee analytics and insights</p>
                    </div>
                </div>

                <div className="grid grid-cols-3" style={styles.stats}>
                    <div className="stat-card fade-in">
                        <div className="stat-value">{summary?.total_employees || 0}</div>
                        <div className="stat-label">Total Employees</div>
                    </div>

                    <div className="stat-card fade-in">
                        <div className="stat-value" style={{ color: 'var(--success)' }}>
                            {summary?.active_employees || 0}
                        </div>
                        <div className="stat-label">Active Employees</div>
                    </div>

                    <div className="stat-card fade-in">
                        <div className="stat-value" style={{ color: 'var(--primary-light)' }}>
                            {summary?.department_breakdown?.length || 0}
                        </div>
                        <div className="stat-label">Departments</div>
                    </div>
                </div>

                <div className="card fade-in" style={styles.reportCard}>
                    <h3 style={styles.cardTitle}>Employee Status Distribution</h3>

                    <div style={styles.statusGrid}>
                        <div style={styles.statusItem}>
                            <div style={styles.statusCircle} className="badge-success">
                                {summary?.active_employees || 0}
                            </div>
                            <div>
                                <div style={styles.statusLabel}>Active</div>
                                <div style={styles.statusPercentage}>
                                    {summary?.total_employees
                                        ? ((summary.active_employees / summary.total_employees) * 100).toFixed(1)
                                        : 0}%
                                </div>
                            </div>
                        </div>

                        <div style={styles.statusItem}>
                            <div style={styles.statusCircle} className="badge-warning">
                                {summary?.on_leave_employees || 0}
                            </div>
                            <div>
                                <div style={styles.statusLabel}>On Leave</div>
                                <div style={styles.statusPercentage}>
                                    {summary?.total_employees
                                        ? ((summary.on_leave_employees / summary.total_employees) * 100).toFixed(1)
                                        : 0}%
                                </div>
                            </div>
                        </div>

                        <div style={styles.statusItem}>
                            <div style={styles.statusCircle} className="badge-danger">
                                {summary?.inactive_employees || 0}
                            </div>
                            <div>
                                <div style={styles.statusLabel}>Inactive</div>
                                <div style={styles.statusPercentage}>
                                    {summary?.total_employees
                                        ? ((summary.inactive_employees / summary.total_employees) * 100).toFixed(1)
                                        : 0}%
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card fade-in" style={styles.reportCard}>
                    <h3 style={styles.cardTitle}>Department-wise Employee Report</h3>

                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Department</th>
                                    <th>Total</th>
                                    <th>Active</th>
                                    <th>On Leave</th>
                                    <th>Inactive</th>
                                </tr>
                            </thead>
                            <tbody>
                                {departmentReport.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>
                                            No data available
                                        </td>
                                    </tr>
                                ) : (
                                    departmentReport.map((dept, index) => (
                                        <tr key={index}>
                                            <td style={{ fontWeight: 600 }}>{dept.department}</td>
                                            <td>
                                                <span className="badge badge-primary">{dept.total}</span>
                                            </td>
                                            <td>
                                                <span className="badge badge-success">{dept.active}</span>
                                            </td>
                                            <td>
                                                <span className="badge badge-warning">{dept.on_leave}</span>
                                            </td>
                                            <td>
                                                <span className="badge badge-danger">{dept.inactive}</span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="grid grid-cols-2" style={styles.insights}>
                    <div className="card fade-in">
                        <h4 style={styles.insightTitle}>📈 Top Department</h4>
                        <div style={styles.insightValue}>
                            {summary?.department_breakdown?.[0]?.department || 'N/A'}
                        </div>
                        <p style={styles.insightDesc}>
                            {summary?.department_breakdown?.[0]?.count || 0} employees
                        </p>
                    </div>

                    <div className="card fade-in">
                        <h4 style={styles.insightTitle}>✅ Activity Rate</h4>
                        <div style={styles.insightValue}>
                            {summary?.total_employees
                                ? ((summary.active_employees / summary.total_employees) * 100).toFixed(1)
                                : 0}%
                        </div>
                        <p style={styles.insightDesc}>
                            {summary?.active_employees || 0} out of {summary?.total_employees || 0} active
                        </p>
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
    loading: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
    },
    header: {
        marginBottom: '2rem',
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.125rem',
    },
    stats: {
        marginBottom: '2rem',
    },
    reportCard: {
        marginBottom: '2rem',
    },
    cardTitle: {
        marginBottom: '1.5rem',
    },
    statusGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2rem',
    },
    statusItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    statusCircle: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        fontWeight: 700,
    },
    statusLabel: {
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
    },
    statusPercentage: {
        fontSize: '1.25rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
    },
    insights: {
        marginTop: '2rem',
    },
    insightTitle: {
        marginBottom: '1rem',
    },
    insightValue: {
        fontSize: '2rem',
        fontWeight: 700,
        background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--secondary) 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    },
    insightDesc: {
        fontSize: '0.875rem',
        marginTop: '0.5rem',
    },
};

export default Reports;
