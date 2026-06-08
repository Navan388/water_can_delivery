import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import { FileText } from 'lucide-react';

const SellerTransaction = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/transactions/seller');
        setTransactions(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="container">
      <Navbar role="Seller" />
      
      <div style={{ margin: '2rem 0' }}>
        <h2 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText /> Transaction History
        </h2>
      </div>

      {transactions.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No transactions found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {transactions.map((t) => (
            <div key={t._id} className="glass" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem' }}>Payment Received</h3>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Date: {new Date(t.createdAt).toLocaleString()}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div><strong>Buyer Name:</strong> {t.buyer.name}</div>
                <div><strong>Size (Quantity):</strong> {t.waterCan.quantity}L</div>
                <div><strong>Count (Numbers):</strong> {t.numbers}</div>
                <div><strong>Total Received:</strong> <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>+${t.totalPrice.toFixed(2)}</span></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SellerTransaction;
