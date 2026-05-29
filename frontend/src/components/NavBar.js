import {Link} from "react-router-dom";

const Navbar = () => {
    return(
        <nav style={{ padding: '10px', background: '#333', color: '#fff', marginBottom: '20px' }}>
            <Link to="/" style={{ color: '#fff', marginRight: '15px' }}>Home</Link>
            <Link to="/products" style={{ color: '#fff', marginRight: '15px' }}>Products</Link>
            <Link to="/stock" style={{ color: '#fff', marginRight: '15px' }}>Stock</Link>
            <Link to="/users" style={{ color: '#fff', marginRight: '15px' }}>Users</Link>
            <Link to="/login" style={{ color: '#fff' }}>Login</Link>
        </nav>
    )
}

export default Navbar;
