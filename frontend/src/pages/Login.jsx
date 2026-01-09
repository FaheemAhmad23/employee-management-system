import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(username, password);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <div style={styles.content} className="fade-in">
                <div style={styles.header}>
                    <h1 style={styles.title}>
                        <span style={styles.icon}>👥</span>
                        Employee Management
                    </h1>
                    <p style={styles.subtitle}>Sign in to manage your employees</p>
                </div>

                <div className="card card-glass" style={styles.card}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="username" className="form-label">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                className="form-input"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                autoFocus
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                className="form-input"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <div style={styles.error}>
                                {error}
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%' }}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div style={styles.demo}>
                        <p style={styles.demoTitle}>Demo Credentials:</p>
                        <p style={styles.demoText}>
                            <strong>Admin:</strong> admin / admin123
                        </p>
                        <p style={styles.demoText}>
                            <strong>HR:</strong> hr / hr123
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
    },
    content: {
        width: '100%',
        maxWidth: '480px',
    },
    header: {
        textAlign: 'center',
        marginBottom: '2rem',
    },
    title: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        marginBottom: '0.5rem',
    },
    icon: {
        fontSize: '2.5rem',
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.125rem',
    },
    card: {
        padding: '2.5rem',
    },
    error: {
        background: 'rgba(239, 68, 68, 0.1)',
        border: '1px solid var(--danger)',
        borderRadius: 'var(--radius-md)',
        padding: '0.75rem 1rem',
        color: 'var(--danger)',
        marginBottom: '1.5rem',
        fontSize: '0.875rem',
    },
    demo: {
        marginTop: '2rem',
        paddingTop: '2rem',
        borderTop: '1px solid var(--border)',
    },
    demoTitle: {
        fontSize: '0.875rem',
        fontWeight: 600,
        marginBottom: '0.5rem',
        color: 'var(--text-primary)',
    },
    demoText: {
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
        marginBottom: '0.25rem',
    },
};

export default Login;
