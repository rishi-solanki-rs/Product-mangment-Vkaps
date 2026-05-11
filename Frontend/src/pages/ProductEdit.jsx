import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Loader from '../components/Loader';
import ProductForm from '../components/ProductForm';
import { useToast } from '../context/ToastContext';

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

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

  const handleSubmit = async (formData) => {
    setSaving(true);

    try {
      const response = await api.put(`/products/${id}`, formData);
      showToast('Product updated successfully', 'success');
      navigate(`/products/${response.data.data._id}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader label="Loading product..." />;
  }

  if (error) {
    return (
      <div className="empty-state">
        <h2>Unable to edit product</h2>
        <p className="field-error">{error}</p>
      </div>
    );
  }

  return (
    <section className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Edit product</h1>
          <p>Update the product fields and optionally replace the image.</p>
        </div>
      </div>

      <ProductForm
        initialValues={product}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        loading={saving}
      />
    </section>
  );
};

export default ProductEdit;
