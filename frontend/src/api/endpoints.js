// // import axios from './axios'

// // // ================= AUTH API =================

// // export const authAPI = {
// //   register: (data) =>
// //     axios.post('/auth/register', data),

// //   login: (data) =>
// //     axios.post('/auth/login', data),

// //   getProfile: () =>
// //     axios.get('/auth/profile'),

// //   updateProfile: (data) =>
// //     axios.put('/auth/profile', data),
// // }

// // // ================= JOBS API =================

// // export const jobsAPI = {
// // getAllJobs: (params) => axios.get('/jobs', { params }),
// // getJobById: (id) => axios.get(`/jobs/${id}`),
// // getRecruiterJobs: () => axios.get('/jobs/recruiter/my-jobs'), // ← add this
// // createJob: (data) => axios.post('/jobs', data),
// // updateJob: (id, data) => axios.put(`/jobs/${id}`, data),
// // deleteJob: (id) => axios.delete(`/jobs/${id}`),
// // applyForJob: (id, resumeId) => axios.post(`/jobs/${id}/apply`, { resumeId }),
// // getRecommendedJobs: () => axios.get('/ai/recommendations'),
// // };

// // // ================= APPLICATIONS API =================

// // export const applicationsAPI = {
// //   getUserApplications: () =>
// //     axios.get('/applications'),

// //   getJobApplications: (jobId) =>
// //     axios.get(`/applications/job/${jobId}`),

// //   updateApplicationStatus: (id, status) =>
// //     axios.patch(`/applications/${id}/status`, {
// //       status,
// //     }),
// // }

// // // ================= ADMIN API =================

// // export const adminAPI = {
// //   getStats: () =>
// //     axios.get('/admin/stats'),

// //   getAllUsers: () =>
// //     axios.get('/admin/users'),

// //   updateUserRole: (id, role) =>
// //     axios.put(`/admin/users/${id}/role`, {
// //       role,
// //     }),

// //   deleteUser: (id) =>
// //     axios.delete(`/admin/users/${id}`),
// // }

// // // ================= RESUME API =================

// // export const resumeAPI = {
// //   uploadResume: (formData) =>
// //     axios.post('/resume/upload', formData),

// //   parseResume: (file) =>
// //     axios.post('/resume/parse', file),
// // }

// import axios from './axios'

// // ================= AUTH API =================
// // Backend: /api/auth  (authRoutes)
// export const authAPI = {
//   register:      (data) => axios.post('/auth/register', data),
//   login:         (data) => axios.post('/auth/login', data),
//   getProfile:    ()     => axios.get('/auth/profile'),
//   updateProfile: (data) => axios.put('/auth/profile', data),
// }

// // ================= JOBS API =================
// // Backend: /api/jobs  (jobRoutes)
// export const jobsAPI = {
//   getAllJobs:       (params) => axios.get('/jobs', { params }),
//   getJobById:       (id)     => axios.get(`/jobs/${id}`),
//   getRecruiterJobs: ()       => axios.get('/jobs/recruiter/my-jobs'),
//   createJob:        (data)   => axios.post('/jobs', data),
//   updateJob:        (id, data) => axios.put(`/jobs/${id}`, data),
//   deleteJob:        (id)     => axios.delete(`/jobs/${id}`),
//   applyForJob:      (id, resumeId) => axios.post(`/jobs/${id}/apply`, { resumeId }),
//   // ✅ FIX: was /applications/job/:id — backend has it under /jobs/:id/applications
//   getJobApplications: (jobId) => axios.get(`/jobs/${jobId}/applications`),
// }

// // ================= APPLICATIONS API =================
// // Backend: applications are under /api/jobs/:id/apply and /api/users
// // ✅ FIX: no standalone /applications route exists — moved to correct endpoints
// export const applicationsAPI = {
//   // User's own applications → userRoutes
//   getUserApplications: () => axios.get('/users/applications'),
//   // Recruiter views applicants for a job → jobRoutes
//   getJobApplications: (jobId) => axios.get(`/jobs/${jobId}/applications`),
//   // Update status → recruiterRoutes
//   updateApplicationStatus: (id, status) =>
//     axios.patch(`/recruiter/applications/${id}/status`, { status }),
// }

// // ================= ADMIN API =================
// // Backend: /api/users and /api/recruiter — no /admin route mounted
// // ✅ FIX: correct prefixes based on server.js mounts
// export const adminAPI = {
//   getStats:       () =>      axios.get('/users/admin/stats'),
//   getAllUsers:     () =>      axios.get('/users/admin/all'),
//   updateUserRole: (id, role) => axios.put(`/users/admin/${id}/role`, { role }),
//   deleteUser:     (id) =>    axios.delete(`/users/admin/${id}`),
// }

// // ================= RESUME API =================
// // Backend: /api/resumes  (resumeRoutes)
// // ✅ FIX: was /resume/upload — backend prefix is /resumes
// export const resumeAPI = {
//   uploadResume: (formData) => axios.post('/resumes/upload', formData, {
//     headers: { 'Content-Type': 'multipart/form-data' },
//   }),
//   parseResume:  (file)     => axios.post('/resumes/parse', file),
//   getMyResumes: ()         => axios.get('/resumes/my'),
//   deleteResume: (id)       => axios.delete(`/resumes/${id}`),
// }

// // ================= AI API =================
// // Backend: /api/ai  (aiRoutes)
// export const aiAPI = {
//   getRecommendedJobs: () => axios.get('/ai/recommendations'),
// }

import axios from './axios'

// ================= AUTH API =================
// Backend: /api/auth (authRoutes)
export const authAPI = {
  register:      (data) => axios.post('/auth/register', data),
  login:         (data) => axios.post('/auth/login', data),
  getProfile:    ()     => axios.get('/auth/profile'),
  updateProfile: (data) => axios.put('/auth/profile', data),
}

// ================= JOBS API =================
// Backend: /api/jobs (jobRoutes)
export const jobsAPI = {
  getAllJobs:         (params)       => axios.get('/jobs', { params }),
  getJobById:         (id)           => axios.get(`/jobs/${id}`),
  getRecruiterJobs:   ()             => axios.get('/jobs/recruiter/my-jobs'),
  createJob:          (data)         => axios.post('/jobs', data),
  updateJob:          (id, data)     => axios.put(`/jobs/${id}`, data),
  deleteJob:          (id)           => axios.delete(`/jobs/${id}`),
  applyForJob:        (id, resumeId) => axios.post(`/jobs/${id}/apply`, { resumeId }),
  getJobApplications: (jobId)        => axios.get(`/jobs/${jobId}/applications`),
}

// ================= APPLICATIONS API =================
// Backend:
//   GET /api/users/applications                     → userRoutes.js ✅
//   GET /api/recruiter/applications                 → recruiterRoutes.js ✅
//   PUT /api/recruiter/applications/:id/status      → recruiterRoutes.js ✅ (PUT not PATCH)
export const applicationsAPI = {
  getUserApplications:    ()           => axios.get('/users/applications'),
  getRecruiterApplications: ()         => axios.get('/recruiter/applications'),
  updateApplicationStatus: (id, status) => axios.put(`/recruiter/applications/${id}/status`, { status }),
}

// ================= RECRUITER API =================
// Backend: /api/recruiter (recruiterRoutes)
export const recruiterAPI = {
  getStats: () => axios.get('/recruiter/stats'),
}

// ================= ADMIN API =================
// ⚠️  No admin routes exist in server.js yet — add to userRoutes.js (see below)
export const adminAPI = {
  getStats:       ()         => axios.get('/users/admin/stats'),
  getAllUsers:     ()         => axios.get('/users/admin/all'),
  updateUserRole: (id, role) => axios.put(`/users/admin/${id}/role`, { role }),
  deleteUser:     (id)       => axios.delete(`/users/admin/${id}`),
}

// ================= RESUME API =================
// Backend: /api/resumes (resumeRoutes)
// ✅ FIX: was /resume/upload — correct prefix is /resumes
export const resumeAPI = {
  uploadResume: (formData) => axios.post('/resumes/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  parseResume:  (file) => axios.post('/resumes/parse', file),
  getMyResumes: ()     => axios.get('/resumes/my'),
  deleteResume: (id)   => axios.delete(`/resumes/${id}`),
}

// ================= AI API =================
// Backend: /api/ai (aiRoutes)
export const aiAPI = {
  getRecommendedJobs: () => axios.get('/ai/recommendations'),
}