import { axiosClient } from './axiosClient';

const RESOURCE = '/tasks';

export const tasksApi = {
  getAll: (params = {}) => axiosClient.get(RESOURCE, { params }).then((r) => r.data),
  getByCourseId: (courseId) =>
    axiosClient.get(RESOURCE, { params: { courseId } }).then((r) => r.data),
  getById: (id) => axiosClient.get(`${RESOURCE}/${encodeURIComponent(id)}`).then((r) => r.data),
  create: (payload) =>
    axiosClient
      .post(RESOURCE, { ...payload, updatedAt: new Date().toISOString() })
      .then((r) => r.data),
  update: (id, payload) =>
    axiosClient
      .put(`${RESOURCE}/${encodeURIComponent(id)}`, {
        ...payload,
        updatedAt: new Date().toISOString(),
      })
      .then((r) => r.data),
  patch: (id, payload) =>
    axiosClient
      .patch(`${RESOURCE}/${encodeURIComponent(id)}`, {
        ...payload,
        updatedAt: new Date().toISOString(),
      })
      .then((r) => r.data),
  remove: (id) =>
    axiosClient.delete(`${RESOURCE}/${encodeURIComponent(id)}`).then(() => id),
};