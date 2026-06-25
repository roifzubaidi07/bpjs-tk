import client from './client'

export const getProfile = (profileCode) =>
  client.get(`/api/profile/${profileCode}`).then((r) => r.data)

export const createProfile = (data) =>
  client.post('/api/profile', data).then((r) => r.data)

export const updateProfile = (profileCode, data) =>
  client.put(`/api/profile/${profileCode}`, data).then((r) => r.data)
