import { useDispatch } from 'react-redux';
import { removeFromCart } from '../services/api';
import { updateCartFromResponse } from '../store/cartSlice';
import { toast } from 'react-toastify';
import styles from './CartItem.module.css';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const product = item.product || item.productId;
  const name = product?.name ?? 'Proizvod';
  const price = product?.price ?? 0;
  const imageUrl = product?.imageUrl;
  const quantity = item.quantity;
  const productId = item.productId?.id ?? item.productId?._id ?? item.productId;

  const handleRemove = async () => {
    try {
      const { data } = await removeFromCart(productId);
      dispatch(updateCartFromResponse(data));
      toast.info('Uklonjeno iz korpe.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Greška.');
    }
  };

  return (
    <div className={styles.row}>
      <div className={styles.imgWrap}>
        {imageUrl && <img src={imageUrl} alt={name} className={styles.img} />}
      </div>
      <div className={styles.info}>
        <h4 className={styles.name}>{name}</h4>
        <p className={styles.price}>{price.toFixed(2)} € × {quantity} = {(price * quantity).toFixed(2)} €</p>
      </div>
      <button type="button" onClick={handleRemove} className={styles.removeBtn} title="Ukloni">
        Ukloni
      </button>
    </div>
  );
}
