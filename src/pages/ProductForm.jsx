import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
    createProduct,
    updateProduct,
    getProduct,
    reset,
} from '../redux/slices/productSlice';
import { toast } from 'react-toastify';
import { FaCloudUploadAlt } from 'react-icons/fa';

export default function ProductForm() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { id } = useParams();
    const isEditMode = !!id;

    const { product, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.products
    );

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        if (isEditMode) {
            dispatch(getProduct(id));
        } else {
            dispatch(reset()); // Reset state when switching to Add mode
            setFormData({
                name: '',
                price: '',
                image: null
            });
            setImagePreview(null);
        }
    }, [isEditMode, id, dispatch]);

    useEffect(() => {
        if (isEditMode && product && product.id == id) { // Ensure we have the right product
            setFormData({
                name: product.name,
                price: product.price,
                image: null
            });
            setImagePreview(product.image_url);
        }
    }, [isEditMode, product, id]);

    useEffect(() => {
        if (isError) {
            // toast.error(message);
        }
    }, [isError, message]);


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData({ ...formData, image: file });
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        if (formData.image) {
            data.append('image', formData.image);
        }

        if (isEditMode) {
            const resultAction = await dispatch(updateProduct({ id, productData: data }));
            if (updateProduct.fulfilled.match(resultAction)) {
                navigate('/');
            }

        } else {
            const resultAction = await dispatch(createProduct(data));
            if (createProduct.fulfilled.match(resultAction)) {
                navigate('/');
            }
        }
    };
    return (
        <div className="content-wrapper">
            <div className="page-title">
                <h2 style={{ fontSize: '2rem' }}>{isEditMode ? 'Edit Product' : 'Add Product'}</h2>
            </div>
            <div className="animate-slide-up" style={{ background: 'white', padding: '3rem', borderRadius: '20px', border: '1px solid #E0E0E0' }}>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem' }}>
                    <div>
                        <div className="form-group">
                            <label className="form-label" style={{ color: '#606060' }}>Product Name</label>
                            <input
                                name="name"
                                className="form-input"
                                placeholder="Product Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={{ background: '#F5F6FA' }}
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: '3rem' }}>
                            <label className="form-label" style={{ color: '#606060' }}>Price</label>
                            <input
                                type="number"
                                name="price"
                                className="form-input"
                                placeholder="Price"
                                value={formData.price}
                                onChange={handleChange}
                                required
                                style={{ background: '#F5F6FA' }}
                            />
                        </div>
                        <button type="submit" className="btn-primary" disabled={isLoading} style={{ width: '150px' }}>
                            {isLoading ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                    <div>
                        <label className="form-label" style={{ color: '#606060', marginBottom: '1rem', display: 'block' }}>Product Image</label>
                        <label
                            htmlFor="product-image"
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '100%',
                                height: '300px',
                                border: '2px dashed #9CB5FF',
                                borderRadius: '16px',
                                background: '#F8FAFF',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem' }} />
                            ) : (
                                <div style={{ textAlign: 'center', color: '#4880FF' }}>
                                    <div style={{ background: '#E9F0FF', borderRadius: '50%', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                                        <FaCloudUploadAlt size={40} />
                                    </div>
                                    <p style={{ fontWeight: '600' }}>Click to upload</p>
                                </div>
                            )}
                            <input
                                id="product-image"
                                type="file"
                                name="image"
                                onChange={handleFileChange}
                                accept="image/*"
                                style={{ display: 'none' }}
                            />
                        </label>
                    </div>
                </form>
            </div>
        </div>
    );
}