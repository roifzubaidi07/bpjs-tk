import client from './client'

export const getEmployments = (profileCode) =>
  client.get(`/api/employment/${profileCode}`).then((r) => r.data)

export const createEmployment = (profileCode, data) =>
  client.post(`/api/employment/${profileCode}`, data).then((r) => r.data)

export const deleteEmployment = (profileCode, id) =>
  client.delete(`/api/employment/${profileCode}`, { params: { id } }).then((r) => r.data)
