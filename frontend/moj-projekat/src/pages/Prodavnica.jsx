import { useState, useEffect } from 'react';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import styles from './Prodavnica.module.css';

export default function Prodavnica() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then(({ data }) => setProducts(data))
      .catch((err) => setError(err.response?.data?.message || 'Greška pri učitavanju.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className={styles.center}>Učitavanje...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Prodavnica</h1>
      <p className={styles.subtitle}>Patike na prodaju</p>
      <div className={styles.grid}>
        {products.map((p) => (
          <ProductCard key={p.id ?? p._id} product={p} />
        ))}
      </div>
    </main>
  );
}
