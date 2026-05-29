import './App.css';
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home";
import User from "./pages/User";
import Navbar from "./components/NavBar";
import Login from "./pages/Login";
import ProductManagement from "./pages/ProductManagement";
import StockManagement from "./pages/StockManagement";
import ProductList from "./pages/ProductList";

function App() {
  return (
      <div>
        <Navbar/>
        <Routes>
            <Route path="/"  element={<Home/>} />
            <Route path="/login"  element={<Login/>} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/manage" element={<ProductManagement />} />
            <Route path="/stock" element={<StockManagement />} />
            <Route path="/users"  element={<User/>} />
        </Routes>
      </div>
  );
}

export default App;
