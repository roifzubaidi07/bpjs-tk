import client from './client'

export const getWorkingExperience = (profileCode) =>
  client.get(`/api/working-experience/${profileCode}`).then((r) => r.data)

export const updateWorkingExperience = (profileCode, workingExperience) =>
  client
    .put(`/api/working-experience/${profileCode}`, { workingExperience })
    .then((r) => r.data)
