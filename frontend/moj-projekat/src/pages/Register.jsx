import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { register, getCart } from '../services/api';
import { setCredentials } from '../store/authSlice';
import { setCart } from '../store/cartSlice';
import styles from './Auth.module.css';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Unesite email i lozinku.');
      return;
    }
    if (password.length < 6) {
      toast.error('Lozinka mora imati najmanje 6 karaktera.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await register(email.trim(), password);
      dispatch(setCredentials({ token: data.token, user: data.user }));
      dispatch(setCart({ items: [] }));
      toast.success('Nalog je kreiran. Dobrodošli!');
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Greška pri registraciji.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.wrap}>
      <div className={styles.card}>
        <h1>Registracija</h1>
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
            Lozinka (min. 6 karaktera)
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </label>
          <button type="submit" disabled={loading} className={styles.submit}>
            {loading ? 'Kreiranje...' : 'Registruj se'}
          </button>
        </form>
        <p className={styles.footer}>
          Već imate nalog? <Link to="/login">Prijavite se</Link>
        </p>
      </div>
    </main>
  );
}
