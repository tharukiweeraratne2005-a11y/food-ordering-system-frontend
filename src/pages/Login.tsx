import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/signin', credentials);
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('role', response.data.role);
            
            alert('Login Successful!');
            navigate('/home'); 
        } catch (error) {
            alert('Invalid Email or Password. Please try again.');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4 card p-4 shadow border-0">
                    <h3 className="text-center mb-4">Login</h3>
                    <form onSubmit={handleLogin}>
                        <div className="mb-3">
                            <input 
                                className="form-control" 
                                type="email" 
                                placeholder="Email Address" 
                                onChange={e => setCredentials({...credentials, email: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="mb-3">
                            <input 
                                className="form-control" 
                                type="password" 
                                placeholder="Password" 
                                onChange={e => setCredentials({...credentials, password: e.target.value})} 
                                required 
                            />
                        </div>
                        <button className="btn btn-primary w-100 mb-3">Login</button>
                    </form>

                    {/* මෙන්න මේ කොටස තමයි අඩුවෙලා තිබුණේ */}
                    <div className="text-center">
                        <p className="mb-0">Don't have an account?</p>
                        <button 
                            className="btn btn-link text-decoration-none" 
                            onClick={() => navigate('/signup')}
                        >
                            Create an Account (Sign Up)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;