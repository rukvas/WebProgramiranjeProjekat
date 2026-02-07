import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { login, getCart } from '../services/api';
import { setCredentials } from '../store/authSlice';
import { setCart } from '../store/cartSlice';
import styles from './Auth.module.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Unesite email i lozinku.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await login(email.trim(), password);
      dispatch(setCredentials({ token: data.token, user: data.user }));
      try {
        const cartRes = await getCart();
        dispatch(setCart(cartRes.data));
      } catch {
        dispatch(setCart({ items: [] }));
      }
      toast.success('Uspešno ste prijavljeni.');
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Greška pri prijavi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.wrap}>
      <div className={styles.card}>
        <h1>Prijava</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vas@email.com"
              autoComplete="email"
            />
          </label>
          <label>
            Lozinka
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </label>
          <button type="submit" disabled={loading} className={styles.submit}>
            {loading ? 'Prijava...' : 'Prijavi se'}
          </button>
        </form>
        <p className={styles.footer}>
          Nemate nalog? <Link to="/register">Registrujte se</Link>
        </p>
      </div>
    </main>
  );
}
