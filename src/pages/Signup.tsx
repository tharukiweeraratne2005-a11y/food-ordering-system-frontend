import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [user, setUser] = useState({ name: '', email: '', password: '', role: 'CUSTOMER' });
    const navigate = useNavigate();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/auth/signup', user);
            alert('Signup Successful! Please Login.');
            navigate('/login');
        } catch (error) {
            alert('Error during signup');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4 card p-4 shadow">
                    <h3 className="text-center mb-4">Sign Up</h3>
                    <form onSubmit={handleSignup}>
                        <input className="form-control mb-2" placeholder="Name" onChange={e => setUser({...user, name: e.target.value})} required />
                        <input className="form-control mb-2" type="email" placeholder="Email" onChange={e => setUser({...user, email: e.target.value})} required />
                        <input className="form-control mb-2" type="password" placeholder="Password" onChange={e => setUser({...user, password: e.target.value})} required />
                        <select className="form-control mb-3" onChange={e => setUser({...user, role: e.target.value})}>
                            <option value="CUSTOMER">Customer</option>
                            <option value="ADMIN">Admin</option>
                        </select>
                        <button className="btn btn-primary w-100">Register</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;