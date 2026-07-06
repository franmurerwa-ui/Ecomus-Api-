import axiosInstance from './axiosInstance';

// role must always be explicit — server defaults to invalid enum value 'STUDENT'
export const register = async (email, password, role = 'USER') => {
  const { data } = await axiosInstance.post('/api/auth/users/register', { email, password, role });
  return data;
};

export const login = async (email, password) => {
  const { data } = await axiosInstance.post('/api/auth/users/login', { email, password });
  return data;
};

export const getMe = async () => {
  const { data } = await axiosInstance.get('/api/auth/users/me');
  return data;
};
