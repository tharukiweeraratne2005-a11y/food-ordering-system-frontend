import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';

const Home = () => {
    const [foods, setFoods] = useState([]);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchFoods = async () => {
            try {
                const response = await api.get('/food');
                setFoods(response.data);
            } catch (error) {
                console.error("Error fetching food:", error);
            }
        };
        fetchFoods();
    }, []);

    return (
        <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <Navbar />
            
            {/* Hero Section */}
            <div className="bg-dark text-white text-center py-5 mb-5 shadow" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <h1 className="display-4 fw-bold">Delicious Food Delivered To You</h1>
                <p className="lead">Choose from our most popular cuisines</p>
            </div>

            <div className="container">
                <div className="row">
                    {foods.length > 0 ? foods.map((item: any) => (
                        <div className="col-md-4 col-sm-6 mb-4" key={item.id}>
                            <div className="card h-100 border-0 shadow-sm food-card" style={{ borderRadius: '15px', overflow: 'hidden', transition: 'transform 0.3s' }}>
                                <div style={{ height: '200px', overflow: 'hidden' }}>
                                    <img 
                                        src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop'} 
                                        className="card-img-top" 
                                        alt={item.name} 
                                        style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h5 className="card-title mb-0 fw-bold">{item.name}</h5>
                                        <span className="badge bg-success rounded-pill">Rs. {item.price}</span>
                                    </div>
                                    <p className="card-text text-muted small">{item.description}</p>
                                    <button className="btn btn-warning w-100 fw-bold shadow-sm mt-2" style={{ borderRadius: '10px' }}
                                        onClick={() => addToCart(item)}
                                        >
                                        Add to Cart 🛒
                                    </button>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center w-100 mt-5 py-5">
                            <div className="spinner-border text-primary mb-3" role="status"></div>
                            <p className="text-muted fs-5">No food items available yet. Go to Admin to add some!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Hover Effects සඳහා CSS */}
            <style>{`
                .food-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.15) !important;
                }
            `}</style>
        </div>
    );
};

export default Home;