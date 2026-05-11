import { useEffect, useMemo, useState } from 'react';
import { getAssetUrl } from '../api/axios';

const initialFormState = {
  name: '',
  price: '',
  category: '',
  inStock: true,
  image: null,
};

const ProductForm = ({ initialValues, onSubmit, submitLabel, loading, serverError }) => {
  const [values, setValues] = useState(initialFormState);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialValues) {
      setValues({
        name: initialValues.name ?? '',
        price: initialValues.price ?? '',
        category: initialValues.category ?? '',
        inStock: initialValues.inStock ?? true,
        image: null,
      });
      setPreview(initialValues.image ?? '');
    }
  }, [initialValues]);

  useEffect(() => {
    if (values.image instanceof File) {
      const objectUrl = URL.createObjectURL(values.image);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }

    if (!initialValues?.image && !values.image) {
      setPreview('');
    }

    return undefined;
  }, [values.image, initialValues]);

  const previewUrl = useMemo(() => {
    if (!preview) {
      return '';
    }

    return preview.startsWith('/uploads/') ? getAssetUrl(preview) : preview;
  }, [preview]);

  const handleChange = (event) => {
    const { name, value, type, checked, files } = event.target;
    setError('');

    if (type === 'file') {
      setValues((current) => ({
        ...current,
        image: files?.[0] ?? null,
      }));
      return;
    }

    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validate = () => {
    if (!values.name.trim() || values.name.trim().length < 2) {
      return 'Name must be at least 2 characters long';
    }

    const priceValue = Number(values.price);
    if (!values.price || Number.isNaN(priceValue) || priceValue <= 0) {
      return 'Price must be greater than 0';
    }

    if (!values.category.trim()) {
      return 'Category is required';
    }

    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const validationMessage = validate();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('price', values.price);
    formData.append('category', values.category.trim());
    formData.append('inStock', String(values.inStock));

    if (values.image) {
      formData.append('image', values.image);
    }

    try {
      await onSubmit(formData);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save product');
    }
  };

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field-group">
          <span>Name</span>
          <input name="name" value={values.name} onChange={handleChange} placeholder="Product name" />
        </label>

        <label className="field-group">
          <span>Price</span>
          <input name="price" type="number" min="0" step="0.01" value={values.price} onChange={handleChange} placeholder="0.00" />
        </label>

        <label className="field-group">
          <span>Category</span>
          <input name="category" value={values.category} onChange={handleChange} placeholder="Example: Electronics" />
        </label>

        <label className="field-group checkbox-row">
          <input name="inStock" type="checkbox" checked={values.inStock} onChange={handleChange} />
          <span>In stock</span>
        </label>

        <label className="field-group full-width">
          <span>Image</span>
          <input name="image" type="file" accept="image/*" onChange={handleChange} />
        </label>
      </div>

      {previewUrl ? (
        <div className="image-preview">
          <img src={previewUrl} alt="Product preview" />
        </div>
      ) : null}

      {error ? <p className="field-error">{error}</p> : null}
      {!error && serverError ? <p className="field-error">{serverError}</p> : null}

      <div className="form-actions">
        <button type="submit" className="button button-primary" disabled={loading}>
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
