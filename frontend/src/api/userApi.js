import axios from "axios";

const BASE_URL = "http://localhost:8083/users";

export const getAllUsers = () => axios.get(BASE_URL);
export const getUserById = (id) => axios.get(`${BASE_URL}/${id}`);
export const createUser = (user) => axios.post(BASE_URL, user);
export const updateUser = (id, user) => axios.put(`${BASE_URL}/${id}`, user);
export const loginUser = (credentials) => axios.post(`${BASE_URL}/login`, credentials);
