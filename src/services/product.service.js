import api from './api';

const getProducts = async () => {
    const response = await api.get('/items');
    return response.data;
};

const getProduct = async (id) => {
    const response = await api.get(`/items/${id}`);
    return response.data;
};

const createProduct = async (productData) => {
    const response = await api.post('/items', productData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

const updateProduct = async (id, productData) => {
    // Laravel might require _method: PUT in FormData for file uploads via POST
    productData.append('_method', 'PUT');
    const response = await api.post(`/items/${id}`, productData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

const deleteProduct = async (id) => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
};

const productService = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
};

export default productService;
