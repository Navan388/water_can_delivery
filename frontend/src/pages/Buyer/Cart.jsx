import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { X, ShoppingCart } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Cart = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, clearCart, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handlePay = async () => {
    try {
      await axios.post('http://localhost:5000/api/transactions', { items: cart });
      clearCart();
      onClose();
      navigate('/buyer/transactions');
    } catch (err) {
      console.error('Payment failed', err);
      alert('Payment failed');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass" style={{ position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}>
          <X size={24} />
        </button>
        
        <h2 className="text-gradient" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShoppingCart /> Product List
        </h2>

        {cart.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>Your cart is empty.</p>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {cart.map((item, index) => (
                <div key={index} className="glass" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Serial No: {item.serialNumber}</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Seller: {item.sellerName} | Size: {item.quantity}L</div>
                    <div>Quantity: {item.numbers} x ${item.price} = ${(item.numbers * item.price).toFixed(2)}</div>
                  </div>
                  <button className="btn btn-danger" style={{ padding: '6px 10px' }} onClick={() => removeFromCart(item.waterCanId)}>Remove</button>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <h3 style={{ fontSize: '1.5rem' }}>Total: ${cartTotal.toFixed(2)}</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-outline" onClick={clearCart}>Cancel</button>
                <button className="btn" onClick={handlePay}>Pay Now</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
