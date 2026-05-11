import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { useAuth } from '../auth/AuthContext';

const ProductList = () => {
  const { isAuthenticated } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        setProducts(response.data.data || []);
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Unable to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <Loader label="Loading products..." />;
  }

  return (
    <section className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Public catalog</span>
          <h1>Product list</h1>
          <p>Browse all products and open any item for more detail.</p>
        </div>

        {isAuthenticated ? (
          <Link to="/admin/create" className="button button-primary">
            Add product
          </Link>
        ) : null}
      </div>

      {error ? <p className="field-error">{error}</p> : null}

      {!error && products.length === 0 ? (
        <div className="empty-state">
          <h2>No products yet</h2>
          <p>The catalog is empty. Log in as admin to create the first product.</p>
        </div>
      ) : null}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
