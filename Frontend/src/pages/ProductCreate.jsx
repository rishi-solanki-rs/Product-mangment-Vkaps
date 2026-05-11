import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import ProductForm from '../components/ProductForm';
import { useToast } from '../context/ToastContext';

const ProductCreate = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);

    try {
      const response = await api.post('/products', formData);
      const createdProduct = response.data.data;
      showToast('Product created successfully', 'success');
      navigate(`/products/${createdProduct._id}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Create product</h1>
          <p>Add a new product to the catalog with an optional image upload.</p>
        </div>
      </div>

      <ProductForm submitLabel="Create product" onSubmit={handleSubmit} loading={loading} />
    </section>
  );
};

export default ProductCreate;
