import axiosInstance from './axiosInstance';

export const getCategories = async (page = 1, limit = 50) => {
  const { data } = await axiosInstance.get('/api/categories', { params: { page, limit } });
  return data;
};
