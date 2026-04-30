import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 

const Navbar = () => {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');
    const { cart } = useCart(); 

    
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow-sm sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold text-warning" to="/home">
                    🍔 FoodOrder
                </Link>
                
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <div className="navbar-nav ms-auto align-items-center">
                        <Link className="nav-link px-3" to="/home">Home</Link>
                        
                        {/* Cart Link with Badge */}
                        <Link className="nav-link px-3 position-relative" to="/cart">
                            Cart 🛒
                            {cartCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" 
                                      style={{ fontSize: '0.7rem', marginTop: '8px' }}>
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {role === 'ADMIN' && (
                            <Link className="nav-link px-3 text-info" to="/admin">Admin Panel</Link>
                        )}

                        <button 
                            className="btn btn-sm btn-outline-danger ms-lg-3 mt-2 mt-lg-0 px-3" 
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;