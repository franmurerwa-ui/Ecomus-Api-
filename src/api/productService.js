import axiosInstance from './axiosInstance';

// GET /api/public/products → { success, data: { grouped, all, total } }
export const getAllProducts = async () => {
  const { data } = await axiosInstance.get('/api/public/products');
  return data;
};

// GET /api/public/products/:id → { success, data: { product, avgRating } }
export const getProductById = async (id) => {
  const { data } = await axiosInstance.get(`/api/public/products/${id}`);
  return data;
};

// GET /api/public/products/category/:categoryId?page&limit
export const getProductsByCategory = async (categoryId, page = 1, limit = 12) => {
  const { data } = await axiosInstance.get(
    `/api/public/products/category/${categoryId}`,
    { params: { page, limit } }
  );
  return data;
};
