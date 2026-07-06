import axiosInstance from './axiosInstance';

export const placeOrderFromCart = async () => {
  const { data } = await axiosInstance.post('/api/auth/orders');
  return data;
};

export const buyNow = async (productId, variantId, quantity = 1) => {
  const payload = { productId, quantity };
  if (variantId) payload.variantId = variantId;
  const { data } = await axiosInstance.post('/api/auth/orders/buy', payload);
  return data;
};

export const getOrders = async (status) => {
  const params = {};
  if (status) params.status = status;
  const { data } = await axiosInstance.get('/api/auth/orders', { params });
  return data;
};

export const getOrderById = async (id) => {
  const { data } = await axiosInstance.get(`/api/auth/orders/${id}`);
  return data;
};
