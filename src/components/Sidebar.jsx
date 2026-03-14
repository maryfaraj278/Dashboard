import { FaThLarge, FaPowerOff, FaClock } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar() {
    const dispatch = useDispatch();
    const handleLogout = () => {
        dispatch(logout());
    };
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/' || location.pathname.startsWith('/products');
        }
        return location.pathname === path;
    };
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <span style={{ color: '#4880FF' }}>Dash</span>Stack
            </div>
            <ul className="nav-links">
                <li className="nav-item">
                    <FaClock /> Dashboard
                </li>
                <li
                    className={`nav-item ${isActive('/') ? 'active' : ''}`}
                    onClick={() => navigate('/')}
                >
                    <FaThLarge /> Products
                </li>
                <li className="nav-item" onClick={handleLogout} style={{ color: '#EF3826', marginTop: 'auto' }}>
                    <FaPowerOff /> Logout
                </li>
            </ul>
        </aside>
    );
}