import axios from "axios";

const BASE_URL = "http://localhost:8083/products";

export const getAllProducts = () => axios.get(BASE_URL);
export const getProductById = (id) => axios.get(`${BASE_URL}/${id}`);
export const createProduct = (product) => axios.post(BASE_URL, product);
export const updateProduct = (id, product) => axios.put(`${BASE_URL}/${id}`, product);
export const deleteProduct = (id) => axios.delete(`${BASE_URL}/${id}`);
export const updateStock = (id, amount) => axios.patch(`${BASE_URL}/${id}/stock?amount=${amount}`);
export const getLowStock = () => axios.get(`${BASE_URL}/low-stock`);
export const searchProducts = (params) => axios.get(`${BASE_URL}/search`, { params });

export const getAllCategories = () => axios.get("http://localhost:8083/categories");
