import React, { useState, useEffect } from 'react';
import { getAllProducts, createProduct, updateProduct, deleteProduct, getAllCategories, searchProducts } from '../api/productApi';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({ name: '', quantity: 0, price: 0, category: { id: '' } });
    const [editId, setEditId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => { 
        loadProducts(); 
        loadCategories();
    }, []);

    const loadProducts = async () => {
        const res = await getAllProducts();
        setProducts(res.data);
    };

    const loadCategories = async () => {
        try {
            const res = await getAllCategories();
            setCategories(res.data);
        } catch (e) {
            console.error("Error loading categories", e);
        }
    };

    const handleSearch = async () => {
        const res = await searchProducts({ name: searchTerm });
        setProducts(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...form, category: form.category.id ? { id: form.category.id } : null };
        if (editId) {
            await updateProduct(editId, payload);
        } else {
            await createProduct(payload);
        }
        setForm({ name: '', quantity: 0, price: 0, category: { id: '' } });
        setEditId(null);
        loadProducts();
    };

    const handleEdit = (p) => {
        setForm({ ...p, category: { id: p.category ? p.category.id : '' } });
        setEditId(p.id);
    };

    const handleDelete = async (id) => {
        if(window.confirm("Delete this product?")) {
            await deleteProduct(id);
            loadProducts();
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Product Management</h2>
            
            <div style={{ marginBottom: '20px' }}>
                <input placeholder="Search by name..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button onClick={handleSearch}>Search</button>
                <button onClick={loadProducts}>Reset</button>
            </div>

            <form onSubmit={handleSubmit} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
                <h3>{editId ? 'Edit' : 'Add'} Product</h3>
                <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
                <input placeholder="Qty" type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
                <select value={form.category.id} onChange={e => setForm({...form, category: {id: e.target.value}})} required>
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.description}</option>)}
                </select>
                <button type="submit">{editId ? 'Update' : 'Add'}</button>
                {editId && <button onClick={() => {setEditId(null); setForm({name:'', quantity:0, price:0, category:{id:''}} )}}>Cancel</button>}
            </form>

            <table border="1" width="100%" style={{ textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#f2f2f2' }}>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>{p.category?.description}</td>
                            <td>{p.price}</td>
                            <td>{p.quantity}</td>
                            <td>
                                <button onClick={() => handleEdit(p)}>Edit</button>
                                <button onClick={() => handleDelete(p.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductManagement;
