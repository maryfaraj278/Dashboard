import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import productService from '../../services/product.service';
import { toast } from 'react-toastify';

const initialState = {
    products: [],
    product: null,
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

// Get all products
export const getProducts = createAsyncThunk('products/getAll', async (_, thunkAPI) => {
    try {
        return await productService.getProducts();
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        // Don't toast on initial load failure if it's just empty or expected
        // toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

// Get single product
export const getProduct = createAsyncThunk('products/getOne', async (id, thunkAPI) => {
    try {
        return await productService.getProduct(id);
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

// Create new product
export const createProduct = createAsyncThunk('products/create', async (productData, thunkAPI) => {
    try {
        return await productService.createProduct(productData);
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

// Update product
export const updateProduct = createAsyncThunk('products/update', async ({ id, productData }, thunkAPI) => {
    try {
        return await productService.updateProduct(id, productData);
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

// Delete product
export const deleteProduct = createAsyncThunk('products/delete', async (id, thunkAPI) => {
    try {
        await productService.deleteProduct(id);
        return id;
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        reset: (state) => {
            state.isError = false;
            state.isSuccess = false;
            state.isLoading = false;
            state.message = '';
            state.product = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.products = action.payload;
            })
            .addCase(getProducts.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
                // Mock data fallback if API fails (matching original Dashboard behavior)
                if (state.products.length === 0) {
                    state.products = [
                        { id: 1, name: 'Apple Watch Series 4', price: '690.00', image_url: 'https://via.placeholder.com/50' },
                        { id: 2, name: 'Apple Watch Series 4', price: '690.00', image_url: 'https://via.placeholder.com/50' },
                    ];
                }
            })
            .addCase(getProduct.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.product = action.payload;
            })
            .addCase(getProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(createProduct.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.products.push(action.payload);
                toast.success("Product created successfully");
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(updateProduct.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.products = state.products.map((product) =>
                    product.id === action.payload.id ? action.payload : product
                );
                toast.success("Product updated successfully");
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(deleteProduct.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.products = state.products.filter(
                    (product) => product.id !== action.payload
                );
                toast.success("Item deleted");
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
                toast.error("Failed to delete");
            });
    },
});

export const { reset } = productSlice.actions;
export default productSlice.reducer;
