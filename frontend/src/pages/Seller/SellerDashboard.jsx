import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import { PlusCircle, Trash2 } from 'lucide-react';

const SellerDashboard = () => {
  const [waterCans, setWaterCans] = useState([]);
  const [filters, setFilters] = useState({ quantity: '', maxPrice: '' });
  const [newCan, setNewCan] = useState({ quantity: '', price: '' });
  const [file, setFile] = useState(null);

  const fetchWaterCans = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      const { data } = await axios.get(`http://localhost:5000/api/watercans/seller?${query}`);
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

  const handleResetFilters = () => {
    setFilters({ quantity: '', maxPrice: '' });
    axios.get(`http://localhost:5000/api/watercans/seller`).then(({ data }) => setWaterCans(data));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!file) return alert('Please upload a picture');
    const formData = new FormData();
    formData.append('quantity', newCan.quantity);
    formData.append('price', newCan.price);
    formData.append('picture', file);

    try {
      await axios.post('http://localhost:5000/api/watercans', formData);
      handleResetAddForm();
      fetchWaterCans();
    } catch (error) {
      console.error(error);
      alert('Failed to add product');
    }
  };

  const handleResetAddForm = () => {
    setNewCan({ quantity: '', price: '' });
    setFile(null);
  };

  const handleRemoveProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/watercans/${id}`);
      fetchWaterCans();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <Navbar role="Seller" />
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', margin: '2rem 0' }}>
        <div>
          <h2 style={{ marginBottom: '1.5rem' }}>My Products</h2>
          
          <form className="glass" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }} onSubmit={handleFilterSubmit}>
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
              <button type="button" className="btn btn-outline" onClick={handleResetFilters}>Reset</button>
            </div>
          </form>

          <div className="card-grid">
            {waterCans.map(can => (
              <div key={can._id} className="card glass">
                <img src={`http://localhost:5000${can.picture}`} alt="Water Can" />
                <div>
                  <p style={{ color: 'var(--text-muted)' }}>Size: {can.quantity}L</p>
                  <p style={{ color: 'var(--primary)', fontSize: '1.5rem', fontWeight: 'bold', margin: '8px 0' }}>${can.price}</p>
                </div>
                <button className="btn btn-danger" onClick={() => handleRemoveProduct(can._id)} style={{ width: '100%' }}>
                  <Trash2 size={16} /> Remove Product
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h3 className="text-gradient" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PlusCircle /> Add Product
          </h3>
          <form onSubmit={handleAddProduct}>
            <div className="input-group">
              <label>Water Can Picture</label>
              <input type="file" onChange={e => setFile(e.target.files[0])} className="input-field" required />
            </div>
            <div className="input-group">
              <label>Quantity (Liters)</label>
              <input type="number" value={newCan.quantity} onChange={e => setNewCan({ ...newCan, quantity: e.target.value })} className="input-field" required />
            </div>
            <div className="input-group">
              <label>Price ($)</label>
              <input type="number" value={newCan.price} onChange={e => setNewCan({ ...newCan, price: e.target.value })} className="input-field" required />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="submit" className="btn" style={{ flex: 1 }}>Add Product</button>
              <button type="button" className="btn btn-outline" onClick={handleResetAddForm}>Reset</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
