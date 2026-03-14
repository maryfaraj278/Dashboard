import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getProducts, deleteProduct, reset } from '../redux/slices/productSlice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
export default function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { products, isLoading, isError, message } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        if (isError) {
            // toast.error(message);
        }
        dispatch(getProducts());

        return () => {
            dispatch(reset());
        }
    }, [isError, message, dispatch]);

    const handleDelete = (id) => {
        if (!window.confirm("Are you sure?")) return;
        dispatch(deleteProduct(id));
    };
    return (
        <div className="content-wrapper">
            <div className="page-title">
                <h2 style={{ fontSize: '2rem' }}>Manage Products</h2>
                <button
                    className="btn-primary"
                    style={{ width: 'auto', padding: '0.8rem 1.5rem', borderRadius: '8px' }}
                    onClick={() => navigate('/products/add')}
                >
                    <FaPlus style={{ marginRight: '0.5rem', fontSize: '0.8rem' }} /> Add Product
                </button>
            </div>
            <div className="table-container animate-slide-up" style={{ borderRadius: '20px', border: 'none', boxShadow: 'none' }}>
                <table className="data-table">
                    <thead style={{ background: '#F9F9FB', borderBottom: '1px solid #E0E0E0' }}>
                        <tr>
                            <th style={{ width: '5%' }}>#</th>
                            <th style={{ width: '30%' }}>Product Name</th>
                            <th style={{ width: '20%' }}>Price</th>
                            <th style={{ width: '20%' }}>Image</th>
                            <th style={{ width: '15%' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 && !isLoading ? (
                            <tr><td colSpan="5" className="text-center" style={{ padding: '2rem' }}>No products found</td></tr>
                        ) : products.map((item, index) => (
                            <tr key={item.id} style={{ background: 'white' }}>
                                <td style={{ fontWeight: '600' }}>{index + 1}</td>
                                <td style={{ fontWeight: '600', color: '#202224' }}>{item.name}</td>
                                <td style={{ fontWeight: '600', color: '#202224' }}>${item.price}</td>
                                <td>
                                    <div style={{ width: '50px', height: '50px', borderRadius: '12px', overflow: 'hidden' }}>
                                        <img src={item.image_url || 'https://via.placeholder.com/50'} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', border: '1px solid #D5D5D5', borderRadius: '6px', overflow: 'hidden', width: 'fit-content' }}>
                                        <button
                                            className="action-btn"
                                            style={{
                                                background: 'white',
                                                border: 'none',
                                                borderRight: '1px solid #D5D5D5',
                                                color: '#606060',
                                                padding: '0.4rem 0.7rem',
                                                cursor: 'pointer',
                                                borderRadius: 0,
                                                display: 'flex',
                                                alignItems: 'center'
                                            }}
                                            onClick={() => navigate(`/products/edit/${item.id}`)}
                                        >
                                            <FaEdit size={14} />
                                        </button>
                                        <button
                                            className="action-btn"
                                            style={{
                                                background: 'white',
                                                border: 'none',
                                                color: '#EF3826',
                                                padding: '0.4rem 0.7rem',
                                                cursor: 'pointer',
                                                borderRadius: 0,
                                                display: 'flex',
                                                alignItems: 'center'
                                            }}
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            <FaTrash size={14} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {isLoading && <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}
            </div>
        </div>
    );
}
