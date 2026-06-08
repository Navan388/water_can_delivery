import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import { ShoppingCart } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import Cart from './Cart';

const BuyerDashboard = () => {
  const [waterCans, setWaterCans] = useState([]);
  const [filters, setFilters] = useState({ sellerName: '', quantity: '', maxPrice: '' });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { addToCart, cart } = useContext(CartContext);

  const fetchWaterCans = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      const { data } = await axios.get(`http://localhost:5000/api/watercans?${query}`);
      setWaterCans(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchWaterCans();
  }, []);

  const handleFilterChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });
  
  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchWaterCans();
  };

  const handleReset = () => {
    setFilters({ sellerName: '', quantity: '', maxPrice: '' });
    // setTimeout because state update is async, wait for re-render or just fetch without state
    axios.get(`http://localhost:5000/api/watercans`).then(({ data }) => setWaterCans(data));
  };

  return (
    <div className="container">
      <Navbar role="Buyer" />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '2rem 0' }}>
        <h2>Available Water Cans</h2>
        <button className="btn" onClick={() => setIsCartOpen(true)}>
          <ShoppingCart size={18} /> Cart ({cart.length})
        </button>
      </div>

      <form className="glass" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }} onSubmit={handleFilterSubmit}>
        <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
          <label>Seller Name</label>
          <input type="text" name="sellerName" value={filters.sellerName} onChange={handleFilterChange} className="input-field" />
        </div>
        <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
          <label>Max Quantity (Size)</label>
          <input type="number" name="quantity" value={filters.quantity} onChange={handleFilterChange} className="input-field" />
        </div>
        <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
          <label>Max Price</label>
          <input type="number" name="maxPrice" value={filters.maxPrice} onChange={handleFilterChange} className="input-field" />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" className="btn">Filter</button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>Reset</button>
        </div>
      </form>

      <div className="card-grid">
        {waterCans.map(can => (
          <div key={can._id} className="card glass">
            <img src={`http://localhost:5000${can.picture}`} alt="Water Can" />
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Seller: {can.seller.name}</h3>
              <p style={{ color: 'var(--text-muted)' }}>Size: {can.quantity}L</p>
              <p style={{ color: 'var(--primary)', fontSize: '1.5rem', fontWeight: 'bold', margin: '8px 0' }}>${can.price}</p>
            </div>
            <button className="btn" style={{ width: '100%' }} onClick={() => addToCart(can)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default BuyerDashboard;
