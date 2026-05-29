import React, { useState, useEffect } from 'react';
import { getAllProducts, searchProducts } from '../api/productApi';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => { loadProducts(); }, []);

    const loadProducts = async () => {
        const res = await getAllProducts();
        setProducts(res.data);
    };

    const handleSearch = async () => {
        const res = await searchProducts({ name: search });
        setProducts(res.data);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Product Inventory List</h2>
            <div style={{ marginBottom: '10px' }}>
                <input 
                    placeholder="Search by name..." 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                />
                <button onClick={handleSearch}>Search</button>
                <button onClick={loadProducts}>Reset</button>
            </div>
            <table border="1" width="100%" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ background: '#f2f2f2' }}>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock Qty</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>{p.category?.description}</td>
                            <td>${p.price}</td>
                            <td>{p.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductList;
