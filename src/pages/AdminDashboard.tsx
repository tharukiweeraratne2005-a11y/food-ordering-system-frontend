import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
    const [foods, setFoods] = useState([]); 
    const [isEditing, setIsEditing] = useState(false); 
    const [currentId, setCurrentId] = useState<number | null>(null); 

    const [food, setFood] = useState({ 
        name: '', 
        price: '', 
        description: '', 
        image: '',
        status: 'AVAILABLE', 
        category: null       
    });

    
    const fetchFoods = async () => {
        try {
            const response = await api.get('/food');
            setFoods(response.data);
        } catch (error) {
            console.error("Error fetching foods:", error);
        }
    };

    useEffect(() => {
        fetchFoods();
    }, []);

    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isEditing && currentId) {
                // Update Logic
                await api.put(`/food/${currentId}`, food);
                alert('Food Item Updated Successfully!');
            } else {
                // Add Logic
                await api.post('/food', food);
                alert('Food Item Added Successfully!');
            }
            
           
            setFood({ name: '', price: '', description: '', image: '', status: 'AVAILABLE', category: null });
            setIsEditing(false);
            setCurrentId(null);
            fetchFoods(); 
        } catch (error) {
            console.error(error);
            alert('Error processing request.');
        }
    };

    
    const handleDelete = async (id: number) => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            try {
                await api.delete(`/food/${id}`);
                alert("Deleted successfully!");
                fetchFoods();
            } catch (error) {
                alert("Delete failed!");
            }
        }
    };

    
    const handleEditClick = (item: any) => {
        setIsEditing(true);
        setCurrentId(item.id);
        setFood({
            name: item.name,
            price: item.price,
            description: item.description,
            image: item.image,
            status: item.status,
            category: item.category
        });
        window.scrollTo(0, 0); 
    };

    return (
        <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh', paddingBottom: '50px' }}>
            <Navbar />
            <div className="container mt-5">
                {/* Form Section */}
                <div className="card p-4 shadow border-0 mx-auto" style={{maxWidth: '500px', borderRadius: '15px'}}>
                    <h3 className={`text-center mb-4 fw-bold ${isEditing ? 'text-primary' : 'text-success'}`}>
                        {isEditing ? 'Update Food Item' : 'Add New Food Item'}
                    </h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Food Name</label>
                            <input className="form-control" placeholder="Enter food name" value={food.name} onChange={e => setFood({...food, name: e.target.value})} required />
                        </div>
                        
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Price (Rs.)</label>
                            <input className="form-control" type="number" placeholder="1200.00" value={food.price} onChange={e => setFood({...food, price: e.target.value})} required />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-bold">Description</label>
                            <textarea className="form-control" rows={3} placeholder="Short description about the food" value={food.description} onChange={e => setFood({...food, description: e.target.value})} required />
                        </div>

                        <div className="mb-4">
                            <label className="form-label small fw-bold">Image URL</label>
                            <input className="form-control" placeholder="https://example.com/image.jpg" value={food.image} onChange={e => setFood({...food, image: e.target.value})} />
                        </div>

                        <button className={`btn ${isEditing ? 'btn-primary' : 'btn-success'} w-100 py-2 fw-bold shadow-sm`} style={{borderRadius: '10px'}}>
                            {isEditing ? 'Update Item' : 'Save to Database'}
                        </button>
                        
                        {isEditing && (
                            <button type="button" className="btn btn-link w-100 mt-2 text-decoration-none" onClick={() => {
                                setIsEditing(false);
                                setFood({ name: '', price: '', description: '', image: '', status: 'AVAILABLE', category: null });
                            }}>Cancel Edit</button>
                        )}
                    </form>
                </div>

                {/* Data Table Section */}
                <div className="mt-5">
                    <h3 className="fw-bold mb-4">Manage Food Menu</h3>
                    <div className="card shadow-sm border-0" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                        <table className="table table-hover mb-0">
                            <thead className="table-dark">
                                <tr>
                                    <th className="ps-4">Image</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th className="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {foods.map((item: any) => (
                                    <tr key={item.id} className="align-middle">
                                        <td className="ps-4">
                                            <img src={item.image || 'https://via.placeholder.com/50'} width="50" height="50" className="rounded shadow-sm" style={{objectFit: 'cover'}} alt="" />
                                        </td>
                                        <td className="fw-bold">{item.name}</td>
                                        <td>Rs. {item.price}</td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEditClick(item)}>
                                                Edit ✏️
                                            </button>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}>
                                                Delete 🗑️
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {foods.length === 0 && <p className="text-center p-4 text-muted">No food items found.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;