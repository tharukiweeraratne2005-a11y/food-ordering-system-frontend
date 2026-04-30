import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Orders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders');
                setOrders(res.data);
            } catch (err) {
                console.error("Error fetching orders:", err);
            }
        };
        fetchOrders();
    }, []);

    return (
        <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
            <Navbar />
            <div className="container mt-4">
                <h2 className="fw-bold mb-4 text-dark">Customer Orders</h2>
                <div className="row">
                    {orders.length === 0 ? <p className="text-center">No orders found.</p> : 
                    orders.map((order: any) => (
                        <div className="col-12 mb-3" key={order.id}>
                            <div className="card shadow-sm border-0" style={{ borderRadius: '15px' }}>
                                <div className="card-header bg-dark text-white d-flex justify-content-between">
                                    <span>Order ID: #{order.id}</span>
                                    <span className="badge bg-warning text-dark">{order.status}</span>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <p className="mb-1 text-muted small">Date: {new Date(order.orderDate).toLocaleString()}</p>
                                            <p className="fw-bold">Customer ID: {order.user?.id || 'Unknown'}</p>
                                        </div>
                                        <div className="col-md-6 text-md-end">
                                            <h4 className="fw-bold text-success">Total: Rs. {order.totalAmount}</h4>
                                        </div>
                                    </div>
                                    <hr />
                                    <h6>Items Ordered:</h6>
                                    <ul className="list-group list-group-flush">
                                        {order.orderItems?.map((item: any, idx: number) => (
                                            <li key={idx} className="list-group-item d-flex justify-content-between align-items-center bg-light mb-1 rounded">
                                                <span>{item.foodItem?.name} <strong>x {item.quantity}</strong></span>
                                                <span>Rs. {item.price * item.quantity}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Orders;