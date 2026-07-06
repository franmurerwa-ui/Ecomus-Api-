import axiosInstance from './axiosInstance';

// GET /api/auth/cart
export const getCart = async () => {
  const { data } = await axiosInstance.get('/api/auth/cart');
  return data;
};

// POST /api/auth/cart/items — variantId is required by the API
export const addCartItem = async (productId, variantId, quantity = 1) => {
  const { data } = await axiosInstance.post('/api/auth/cart/items', {
    productId,
    variantId,
    quantity,
  });
  return data;
};

// PATCH /api/auth/cart/items/:itemId
export const updateCartItem = async (itemId, quantity) => {
  const { data } = await axiosInstance.patch(`/api/auth/cart/items/${itemId}`, { quantity });
  return data;
};

// DELETE /api/auth/cart/items/:itemId
export const removeCartItem = async (itemId) => {
  const { data } = await axiosInstance.delete(`/api/auth/cart/items/${itemId}`);
  return data;
};

// DELETE /api/auth/cart
export const clearCart = async () => {
  const { data } = await axiosInstance.delete('/api/auth/cart');
  return data;
};
