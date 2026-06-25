import client from './client'

export const uploadPhoto = (profileCode, base64img) =>
  client.put(`/api/photo/${profileCode}`, { base64img }).then((r) => r.data)

export const deletePhoto = (profileCode) =>
  client.delete(`/api/photo/${profileCode}`).then((r) => r.data)
