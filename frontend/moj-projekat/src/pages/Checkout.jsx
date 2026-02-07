import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { checkout } from '../services/api';
import { clearCart } from '../store/cartSlice';
import styles from './Checkout.module.css';

export default function Checkout() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((s) => s.cart);

  const total = items.reduce((sum, i) => {
    const p = i.product || i.productId;
    return sum + (p?.price ?? 0) * (i.quantity || 0);
  }, 0);

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error('Korpa je prazna.');
      return;
    }
    if (!address.trim()) {
      toast.error('Unesite adresu za dostavu.');
      return;
    }
    if (!phone.trim()) {
      toast.error('Unesite broj telefona.');
      return;
    }
    setLoading(true);
    try {
      await checkout({ address: address.trim(), phone: phone.trim() });
      dispatch(clearCart());
      setDone(true);
      toast.success('Kupovina uspešno završena!');
      setTimeout(() => navigate('/'), 2500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Greška pri završetku kupovine.');
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <main className={styles.main}>
        <div className={styles.success}>
          <h1>Hvala na kupovini!</h1>
          <p>Porudžbina je primljena. Uspešno ste završili kupovinu.</p>
          <p>Preusmeravanje na početnu...</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <h1>Završi kupovinu</h1>
      <div className={styles.box}>
        <p className={styles.total}>
          Ukupno za plaćanje: <strong>{total.toFixed(2)} €</strong>
        </p>
        <p className={styles.note}>
          Unesite adresu i broj telefona za „dostavu”. Simulacija plaćanja – porudžbina će biti
          označena kao završena.
        </p>
        <form onSubmit={handleConfirm} className={styles.form}>
          <label className={styles.label}>
            Adresa za dostavu
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Ulica i broj, grad, poštanski broj"
              className={styles.input}
            />
          </label>
          <label className={styles.label}>
            Broj telefona
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="npr. 060 123 4567"
              className={styles.input}
            />
          </label>
          <button type="submit" disabled={loading} className={styles.btn}>
            {loading ? 'Obrada...' : 'Potvrdi kupovinu'}
          </button>
        </form>
      </div>
    </main>
  );
}
