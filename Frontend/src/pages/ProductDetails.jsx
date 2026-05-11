import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getAssetUrl } from '../api/axios';
import Loader from '../components/Loader';
import { useAuth } from '../auth/AuthContext';
import { useToast } from '../context/ToastContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data.data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Unable to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    const shouldDelete = window.confirm('Delete this product?');
    if (!shouldDelete) {
      return;
    }

    setDeleting(true);

    try {
      await api.delete(`/products/${id}`);
      showToast('Product deleted successfully', 'success');
      navigate('/products', { replace: true });
    } catch (requestError) {
      showToast(requestError.response?.data?.message || 'Unable to delete product', 'error');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loader label="Loading product details..." />;
  }

  if (error) {
    return (
      <div className="empty-state">
        <h2>Product not available</h2>
        <p className="field-error">{error}</p>
        <Link to="/products" className="button button-primary">
          Back to products
        </Link>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <section className="detail-layout">
      <div className="detail-media">
        {product.image ? <img src={getAssetUrl(product.image)} alt={product.name} /> : <div className="image-placeholder large">No image uploaded</div>}
      </div>

      <article className="detail-content">
        <span className={product.inStock ? 'status-pill status-pill-success' : 'status-pill status-pill-muted'}>
          {product.inStock ? 'In stock' : 'Out of stock'}
        </span>
        <h1>{product.name}</h1>
        <p className="product-category">{product.category}</p>
        <p className="detail-price">₹{Number(product.price).toFixed(2)}</p>
        <p className="detail-meta">Created at {new Date(product.createdAt).toLocaleString()}</p>

        {isAuthenticated ? (
          <div className="detail-actions">
            <Link to={`/admin/edit/${product._id}`} className="button button-primary">
              Edit product
            </Link>
            <button type="button" className="button button-danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete product'}
            </button>
          </div>
        ) : null}
      </article>
    </section>
  );
};

export default ProductDetails;
