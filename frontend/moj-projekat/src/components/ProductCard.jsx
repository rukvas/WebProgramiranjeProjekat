import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../services/api';
import { updateCartFromResponse } from '../store/cartSlice';
import { toast } from 'react-toastify';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const token = useSelector((s) => s.auth.token);

  // Dodaj u korpu
  const handleAddToCart = async () => {
    if (!token) {
      toast.error('Morate biti prijavljeni da biste dodali u korpu.');
      return;
    }
    try {
      const { data } = await addToCart(product.id ?? product._id, 1);
      dispatch(updateCartFromResponse(data));
      toast.success('Dodato u korpu!');
    } catch (err) {
      const msg = err.response?.data?.message || 'Greška pri dodavanju.';
      toast.error(msg);
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.imgWrap}>
        <img src={product.imageUrl} alt={product.name} className={styles.img} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.desc}>{product.description}</p>
        <p className={styles.price}>{product.price.toFixed(2)} €</p>
        <button type="button" onClick={handleAddToCart} className={styles.addBtn}>
          Dodaj u korpu
        </button>
      </div>
    </article>
  );
}
