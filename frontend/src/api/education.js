import client from './client'

export const getEducations = (profileCode) =>
  client.get(`/api/education/${profileCode}`).then((r) => r.data)

export const createEducation = (profileCode, data) =>
  client.post(`/api/education/${profileCode}`, data).then((r) => r.data)

export const deleteEducation = (profileCode, id) =>
  client.delete(`/api/education/${profileCode}`, { params: { id } }).then((r) => r.data)
