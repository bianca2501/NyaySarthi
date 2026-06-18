import React, { useState } from 'react';

const LoginModal = ({ isOpen, onClose, onLogin }) => {
    const [email, setEmail] = useState('demo@lawyer.com');
    const [password, setPassword] = useState('demolawyer123');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isSignup, setIsSignup] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (data.success) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                onLogin(data.user);
                onClose();
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            setError('Cannot connect to server. Make sure backend is running on port 5000');
        }
        setLoading(false);
    };

    return (
        <div className="modal-overlay active" onClick={onClose}>
            <div className="login-modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <button className="close-modal" onClick={onClose}>
                        <i className="fas fa-times"></i>
                    </button>
                    <h3>Welcome Back, Advocate</h3>
                    <p>Access your AI legal assistant dashboard</p>
                </div>
                
                <div className="modal-body">
                    {error && <div className="error-message">{error}</div>}
                    
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                placeholder="advocate.name@lawfirm.com"
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label>Password</label>
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                        
                        <div className="form-options">
                            <div className="remember-me">
                                <input type="checkbox" id="remember-me" defaultChecked />
                                <label htmlFor="remember-me">Remember me</label>
                            </div>
                            <button type="button" className="forgot-password" onClick={() => alert('Password reset coming soon!')}>Forgot password?</button>
                        </div>
                        
                        <button type="submit" className="modal-btn" disabled={loading}>
                            <i className="fas fa-sign-in-alt"></i>
                            {loading ? 'Logging in...' : 'Access Legal Dashboard'}
                        </button>
                    </form>
                    
                    <div className="auth-divider">
                        <span>Or continue with</span>
                    </div>
                    
                    <button className="btn-google" onClick={() => alert('Google login coming soon!')}>
                        <i className="fab fa-google"></i>
                        Google Account
                    </button>
                    
                    <div className="modal-footer">
                        New to NyaySarthi? <a href="#" onClick={(e) => { e.preventDefault(); alert('Signup coming soon! Use demo credentials.'); }}>Create professional account</a>
                    </div>
                    
                    <div className="demo-notice">
                        <p><strong>Demo Access Available</strong><br />
                        Use email: <strong>demo@lawyer.com</strong> and password: <strong>demolawyer123</strong></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;