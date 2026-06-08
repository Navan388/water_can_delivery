import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Register from './pages/Auth/Register';
import Login from './pages/Auth/Login';
import BuyerDashboard from './pages/Buyer/BuyerDashboard';
import SellerDashboard from './pages/Seller/SellerDashboard';
import BuyerTransaction from './pages/Buyer/BuyerTransaction';
import SellerTransaction from './pages/Seller/SellerTransaction';
import BuyerProfile from './pages/Buyer/BuyerProfile';
import SellerProfile from './pages/Seller/SellerProfile';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) return <div className="auth-container">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'Buyer' ? "/buyer/dashboard" : "/seller/dashboard"} />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        
        {/* Buyer Routes */}
        <Route path="/buyer/dashboard" element={<ProtectedRoute role="Buyer"><BuyerDashboard /></ProtectedRoute>} />
        <Route path="/buyer/transactions" element={<ProtectedRoute role="Buyer"><BuyerTransaction /></ProtectedRoute>} />
        <Route path="/buyer/profile" element={<ProtectedRoute role="Buyer"><BuyerProfile /></ProtectedRoute>} />

        {/* Seller Routes */}
        <Route path="/seller/dashboard" element={<ProtectedRoute role="Seller"><SellerDashboard /></ProtectedRoute>} />
        <Route path="/seller/transactions" element={<ProtectedRoute role="Seller"><SellerTransaction /></ProtectedRoute>} />
        <Route path="/seller/profile" element={<ProtectedRoute role="Seller"><SellerProfile /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
