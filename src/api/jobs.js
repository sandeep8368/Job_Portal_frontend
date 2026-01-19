import axios from "axios"

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
})

/* Jobs CRUD */
export const getJobs = () => API.get("jobs/")
export const createJob = (data) => API.post("jobs/", data)
export const updateJob = (id, data) => API.patch(`jobs/${id}/`, data)
export const deleteJob = (id) => API.delete(`jobs/${id}/`)
export const duplicateJob = (id) => API.post(`jobs/${id}/duplicate/`)

/* ✅ Analytics */
export const getJobAnalytics = () => API.get("jobs/analytics/")
