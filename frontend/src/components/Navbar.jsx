import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Droplet, LogOut, User, FileText, LayoutDashboard } from 'lucide-react';

const Navbar = ({ role }) => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const basePath = role === 'Buyer' ? '/buyer' : '/seller';

  return (
    <nav className="navbar glass">
      <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Droplet color="var(--primary)" />
        <span className="text-gradient" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>WaterDelivery</span>
      </div>
      <div className="nav-links">
        <Link to={`${basePath}/dashboard`} className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link to={`${basePath}/transactions`} className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <FileText size={18} /> Transactions
        </Link>
        <Link to={`${basePath}/profile`} className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <User size={18} /> Profile
        </Link>
        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
