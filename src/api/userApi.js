import { axiosClient } from './axiosClient';

export const userApi = {
  get: () => axiosClient.get('/profile').then((r) => r.data),
  patch: (payload) => axiosClient.patch('/profile', payload).then((r) => r.data),
};