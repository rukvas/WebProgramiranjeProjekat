import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCart } from '../services/api';
import { setCart } from '../store/cartSlice';
import CartItem from '../components/CartItem';
import styles from './Cart.module.css';

export default function Cart() {
  const dispatch = useDispatch();
  const { items, totalItems } = useSelector((s) => s.cart);
  const token = useSelector((s) => s.auth.token);

  useEffect(() => {
    if (token) {
      getCart()
        .then(({ data }) => dispatch(setCart(data)))
        .catch(() => dispatch(setCart({ items: [] })));
    }
  }, [token, dispatch]);

  const total = items.reduce((sum, i) => {
    const p = i.product || i.productId;
    const price = p?.price ?? 0;
    return sum + price * (i.quantity || 0);
  }, 0);

  return (
    <main className={styles.main}>
      <h1>Vaša korpa</h1>
      {!token ? (
        <p className={styles.msg}>
          <Link to="/login">Prijavite se</Link> da biste videli korpu.
        </p>
      ) : items.length === 0 ? (
        <p className={styles.msg}>
          Korpa je prazna. <Link to="/prodavnica">Pogledajte patike</Link>.
        </p>
      ) : (
        <>
          <div className={styles.list}>
            {items.map((item) => (
              <CartItem
                key={String(item.productId?.id ?? item.productId?._id ?? item.productId)}
                item={item}
              />
            ))}
          </div>
          <div className={styles.footer}>
            <p className={styles.total}>Ukupno: {total.toFixed(2)} €</p>
            <Link to="/checkout" className={styles.checkoutBtn}>
              Završi kupovinu
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
