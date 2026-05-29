import React, { useState, useEffect } from 'react';
import { getAllProducts, updateStock, getLowStock } from '../api/productApi';

const StockManagement = () => {
    const [products, setProducts] = useState([]);
    const [lowStock, setLowStock] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const resAll = await getAllProducts();
        setProducts(resAll.data);
        const resLow = await getLowStock();
        setLowStock(resLow.data);
    };

    const handleStockUpdate = async (id, amount) => {
        await updateStock(id, amount);
        loadData();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Stock Management</h2>
            
            <div style={{ marginBottom: '30px', border: '1px solid red', padding: '10px' }}>
                <h3 style={{ color: 'red' }}>Low Stock Alerts (Threshold: 10)</h3>
                <ul>
                    {lowStock.map(p => (
                        <li key={p.id}>{p.name} - Only {p.quantity} left!</li>
                    ))}
                    {lowStock.length === 0 && <li>No low stock items.</li>}
                </ul>
            </div>

            <h3>Inventory Levels</h3>
            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Current Quantity</th>
                        <th>Adjust Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>{p.quantity}</td>
                            <td>
                                <button onClick={() => handleStockUpdate(p.id, 1)}>Add (+1)</button>
                                <button onClick={() => handleStockUpdate(p.id, -1)} disabled={p.quantity <= 0}>Reduce (-1)</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StockManagement;
