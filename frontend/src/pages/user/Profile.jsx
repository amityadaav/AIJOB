import React, { useState, useContext, useEffect } from 'react'
import './Profile.css'
import { AuthContext } from '../../context/AuthContext'
import { authAPI } from '../../api/endpoints'
import Navbar from '../../components/common/Navbar'
import Sidebar from '../../components/common/Sidebar'
import Loader from '../../components/common/Loader'
import toast from 'react-hot-toast'
import { FaUser, FaEnvelope, FaPhone, FaBriefcase, FaSave, FaEdit } from 'react-icons/fa'

const UserProfile = () => {
  const { user, updateUser } = useContext(AuthContext)
  const [loading, setLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    experience: '',
    education: '',
    currentJob: '',
    location: ''
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name:       user.name       || '',
        email:      user.email      || '',
        phone:      user.phone      || '',
        skills:     user.skills     || '',
        experience: user.experience || '',
        education:  user.education  || '',
        currentJob: user.currentJob || '',
        location:   user.location   || ''
      })
    }
  }, [user])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await authAPI.updateProfile(formData)
      // axios interceptor unwraps .data — response is already the payload
      updateUser(response.user || response)
      toast.success('Profile updated successfully!')
      setIsEditing(false)
    } catch (error) {
      toast.error(error.message || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return <Loader />

  return (
    <div className="page-layout">
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar />
        <div className="page-content">

          <div className="profile-container">
            <div className="profile-card">

              {/* Header */}
              <div className="profile-header">
                <div>
                  <h1>My Profile</h1>
                  <p>Manage your personal information</p>
                </div>
                {!isEditing && (
                  <button onClick={() => setIsEditing(true)} className="edit-btn">
                    <FaEdit /> Edit
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="profile-content">
                {isEditing ? (
                  <form onSubmit={handleSubmit} className="profile-form">
                    <div className="profile-grid">
                      <input name="name"       value={formData.name}       onChange={handleChange} placeholder="Full Name" />
                      <input name="email"      value={formData.email}      onChange={handleChange} placeholder="Email" />
                      <input name="phone"      value={formData.phone}      onChange={handleChange} placeholder="Phone" />
                      <input name="currentJob" value={formData.currentJob} onChange={handleChange} placeholder="Current Job" />
                      <input name="location"   value={formData.location}   onChange={handleChange} placeholder="Location" />
                      <textarea name="skills"    value={formData.skills}    onChange={handleChange} placeholder="Skills" />
                      <input    name="experience" value={formData.experience} onChange={handleChange} placeholder="Experience" />
                      <textarea name="education" value={formData.education} onChange={handleChange} placeholder="Education" />
                    </div>
                    <div className="profile-actions">
                      <button type="button" onClick={() => setIsEditing(false)} className="btn-cancel">
                        Cancel
                      </button>
                      <button type="submit" disabled={loading} className="btn-save">
                        <FaSave />
                        {loading ? 'Saving...' : 'Save'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="profile-view">
                    <div className="info-grid">
                      <div><FaUser />     {user.name}</div>
                      <div><FaEnvelope /> {user.email}</div>
                      <div><FaPhone />    {user.phone      || 'N/A'}</div>
                      <div><FaBriefcase />{user.currentJob || 'N/A'}</div>
                    </div>
                    <div className="section">
                      <h3>Skills</h3>
                      <p>{user.skills || 'Not provided'}</p>
                    </div>
                    <div className="section">
                      <h3>Experience</h3>
                      <p>{user.experience || 'Not provided'}</p>
                    </div>
                    <div className="section">
                      <h3>Education</h3>
                      <p>{user.education || 'Not provided'}</p>
                    </div>
                    <div className="section">
                      <h3>Location</h3>
                      <p>{user.location || 'Not provided'}</p>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default UserProfile