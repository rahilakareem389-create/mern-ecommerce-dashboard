import { createContext, useContext, useReducer, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const ProductContext = createContext();

const initialState = {
  products: [],
  stats: null,
  loading: true,
  error: null,
};

const productReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'ADD_PRODUCT':
      return { ...state, products: [action.payload, ...state.products] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((p) =>
          p._id === action.payload._id ? action.payload : p
        ),
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((p) => p._id !== action.payload),
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const fetchProducts = async (params = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const { data } = await api.get('/products', { params });
      dispatch({ type: 'SET_PRODUCTS', payload: data });
    } catch (error) {
      toast.error('Failed to fetch products');
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/products/stats');
      dispatch({ type: 'SET_STATS', payload: data });
    } catch (error) {
      console.error('Stats error:', error);
    }
  };

  const addProduct = async (product) => {
    try {
      const { data } = await api.post('/products', product);
      dispatch({ type: 'ADD_PRODUCT', payload: data });
      toast.success('Product added successfully!');
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add product');
      throw error;
    }
  };

  const updateProduct = async (id, product) => {
    try {
      const { data } = await api.put(`/products/${id}`, product);
      dispatch({ type: 'UPDATE_PRODUCT', payload: data });
      toast.success('Product updated successfully!');
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update product');
      throw error;
    }
  };

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
      toast.success('Product deleted successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete product');
      throw error;
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchStats();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        ...state,
        fetchProducts,
        fetchStats,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);