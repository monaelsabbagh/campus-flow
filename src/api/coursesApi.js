import { axiosClient } from './axiosClient';
import { tasksApi } from './tasksApi';

const RESOURCE = '/courses';

export const coursesApi = {
  getAll: () => axiosClient.get(RESOURCE).then((r) => r.data),
  getById: (id) => axiosClient.get(`${RESOURCE}/${encodeURIComponent(id)}`).then((r) => r.data),
  create: (payload) => axiosClient.post(RESOURCE, payload).then((r) => r.data),
  update: (id, payload) =>
    axiosClient.put(`${RESOURCE}/${encodeURIComponent(id)}`, payload).then((r) => r.data),
  removeWithTasks: async (id) => {
    const relatedTasks = await tasksApi.getByCourseId(id);
    await Promise.all(relatedTasks.map((t) => tasksApi.remove(t.id)));
    await axiosClient.delete(`${RESOURCE}/${encodeURIComponent(id)}`);
    return id;
  },
};