import React from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import api from '../services/api'; 

const Cart = () => {
    const { cart, removeFromCart, addToCart, clearCart } = useCart();
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const handleCheckout = async () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        
        const orderData = {
            totalAmount: totalPrice,
            status: "PENDING",
            user: { id: localStorage.getItem('userId') }, 
            orderItems: cart.map(item => ({
                foodItem: { id: item.id },
                quantity: item.quantity,
                price: item.price
            }))
        };

        try {
            await api.post('/orders', orderData);
            alert("Order Placed Successfully! 🍕");
            clearCart(); 
        } catch (error) {
            console.error("Order Error:", error);
            alert("Failed to place order. Make sure you are logged in.");
        }
    };

    return (
        <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <Navbar />
            <div className="container py-5">
                <h2 className="text-center mb-4 fw-bold">Your Shopping Cart</h2>
                {cart.length === 0 ? (
                    <div className="alert alert-info text-center">Your cart is empty.</div>
                ) : (
                    <div className="row">
                        <div className="col-lg-8">
                            {cart.map((item) => (
                                <div className="card mb-3 shadow-sm border-0 p-3" key={item.id}>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h5 className="mb-0 fw-bold">{item.name}</h5>
                                            <small className="text-muted">Rs. {item.price} x {item.quantity}</small>
                                        </div>
                                        <div className="text-end">
                                            <p className="fw-bold mb-0 text-success">Rs. {item.price * item.quantity}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="col-lg-4">
                            <div className="card shadow-sm border-0 p-4 bg-white">
                                <h4 className="fw-bold">Order Summary</h4>
                                <hr />
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="fs-5 fw-bold">Total:</span>
                                    <span className="fs-5 fw-bold text-primary">Rs. {totalPrice}</span>
                                </div>
                                <button className="btn btn-warning w-100 fw-bold py-2" onClick={handleCheckout}>
                                    Proceed to Checkout 🚀
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;