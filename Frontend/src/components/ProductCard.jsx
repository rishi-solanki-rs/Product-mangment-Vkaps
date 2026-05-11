import { Link } from 'react-router-dom';
import { getAssetUrl } from '../api/axios';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-media">
        {product.image ? <img src={getAssetUrl(product.image)} alt={product.name} /> : <div className="image-placeholder">No image</div>}
      </div>
      <div className="product-card-body">
        <div className="product-card-head">
          <h3>{product.name}</h3>
          <span className={product.inStock ? 'status-pill status-pill-success' : 'status-pill status-pill-muted'}>
            {product.inStock ? 'In stock' : 'Out of stock'}
          </span>
        </div>
        <p className="product-category">{product.category}</p>
        <div className="product-card-footer">
          <strong>₹{Number(product.price).toFixed(2)}</strong>
          <span className="card-link-text">View details</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
