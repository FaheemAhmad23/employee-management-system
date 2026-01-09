import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav style={styles.nav}>
            <div className="container" style={styles.container}>
                <div style={styles.brand}>
                    <h3 style={styles.logo}>
                        <span style={styles.logoIcon}>👥</span> Employee MS
                    </h3>
                </div>

                <div style={styles.links}>
                    <Link
                        to="/dashboard"
                        style={isActive('/dashboard') ? { ...styles.link, ...styles.linkActive } : styles.link}
                    >
                        Dashboard
                    </Link>
                    <Link
                        to="/employees"
                        style={isActive('/employees') ? { ...styles.link, ...styles.linkActive } : styles.link}
                    >
                        Employees
                    </Link>
                    <Link
                        to="/reports"
                        style={isActive('/reports') ? { ...styles.link, ...styles.linkActive } : styles.link}
                    >
                        Reports
                    </Link>
                </div>

                <div style={styles.user}>
                    <div style={styles.userInfo}>
                        <span style={styles.userName}>{user?.username}</span>
                        <span className="badge badge-primary">{user?.role}</span>
                    </div>
                    <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(20px)',
    },
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brand: {
        display: 'flex',
        alignItems: 'center',
    },
    logo: {
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--secondary) 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    },
    logoIcon: {
        fontSize: '1.75rem',
    },
    links: {
        display: 'flex',
        gap: '2rem',
        alignItems: 'center',
    },
    link: {
        color: 'var(--text-secondary)',
        textDecoration: 'none',
        fontWeight: 500,
        transition: 'color var(--transition-fast)',
        position: 'relative',
    },
    linkActive: {
        color: 'var(--primary-light)',
    },
    user: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.25rem',
    },
    userName: {
        fontWeight: 600,
        fontSize: '0.875rem',
    },
};

export default Navbar;
