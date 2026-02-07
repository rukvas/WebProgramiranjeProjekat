import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { setCart } from '../store/cartSlice';
import { getCart } from '../services/api';
import styles from './Header.module.css';

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((s) => s.auth);
  const totalItems = useSelector((s) => s.cart.totalItems);

  useEffect(() => {
    if (token) {
      getCart().then(({ data }) => dispatch(setCart(data))).catch(() => {});
    }
  }, [token, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Patike Shop
      </Link>
      <nav className={styles.nav}>
        <Link to="/">Početna</Link>
        {token && (
          <>
            <Link to="/prodavnica">Prodavnica</Link>
            <Link to="/cart" className={styles.cartLink}>
              Korpa {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
            </Link>
          </>
        )}
        {token && user ? (
          <>
            <span className={styles.email}>{user.email}</span>
            <button type="button" onClick={handleLogout} className={styles.btn}>
              Odjavi se
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.loginBtn}>Prijavi se</Link>
            <Link to="/register" className={styles.registerBtn}>Registracija</Link>
          </>
        )}
      </nav>
    </header>
  );
}
