import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [hasError, setHasError] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (username === 'andriana' && password === '123456') {
            setHasError(false);
            navigate('/cocktails');
        } else {
            setHasError(true);
        }
    };

    return (
        <div className="login-screen">
            <form onSubmit={handleSubmit} className="login-form">
                <h2>Welcome Back</h2>
                
                {hasError && <div className="error-text">invalid credentials</div>}
                
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className={hasError ? 'input-error' : ''}
                    />
                </div>
                
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={hasError ? 'input-error' : ''}
                    />
                </div>
                
                <button type="submit" className="btn-primary">Sign In</button>
            </form>
        </div>
    );
}

export default Login;