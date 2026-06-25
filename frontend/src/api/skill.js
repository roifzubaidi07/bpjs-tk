import client from './client'

export const getSkills = (profileCode) =>
  client.get(`/api/skill/${profileCode}`).then((r) => r.data)

export const createSkill = (profileCode, data) =>
  client.post(`/api/skill/${profileCode}`, data).then((r) => r.data)

export const deleteSkill = (profileCode, id) =>
  client.delete(`/api/skill/${profileCode}`, { params: { id } }).then((r) => r.data)
