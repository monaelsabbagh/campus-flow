import { axiosClient } from './axiosClient';

const DEFAULT_PROFILE = {
  id: '1',
  name: 'Maya Lin',
  email: 'maya@campusflow.edu',
  major: 'CS & HCI · Junior',
  theme: 'light',
};

export const profileApi = {
  async get() {
    const { data } = await axiosClient.get('/profile');
    if (Array.isArray(data)) {
      return data[0] || DEFAULT_PROFILE;
    }
    return data || DEFAULT_PROFILE;
  },

  async create(payload) {
    const { data } = await axiosClient.post('/profile', { ...DEFAULT_PROFILE, ...payload });
    return data;
  },

  async patch(payload) {
    const current = await this.get().catch(() => DEFAULT_PROFILE);
    const id = current?.id || '1';
    const nextPayload = { ...DEFAULT_PROFILE, ...current, ...payload };

    try {
      const { data } = await axiosClient.patch('/profile', nextPayload);
      return data;
    } catch {
      try {
        const { data } = await axiosClient.put('/profile', nextPayload);
        return data;
      } catch {
        const { data } = await axiosClient.put(`/profile/${encodeURIComponent(id)}`, nextPayload);
        return data;
      }
    }
  },
};