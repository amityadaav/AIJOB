import React, { useState, useEffect } from 'react'
import './Jobs.css'
import { jobsAPI, applicationsAPI } from '../../api/endpoints'
import Navbar from '../../components/common/Navbar'
import JobCard from '../../components/user/JobCard'
import Loader from '../../components/common/Loader'
import toast from 'react-hot-toast'
import { FaSearch, FaFilter } from 'react-icons/fa'

const UserJobs = () => {
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [appliedJobs, setAppliedJobs] = useState(new Set())
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    category: '',
    minSalary: ''
  })

  useEffect(() => {
    fetchJobs()
    fetchAppliedJobs()
  }, [])

  useEffect(() => {
    filterJobs()
  }, [searchTerm, filters, jobs])

  const fetchJobs = async () => {
    try {
      const response = await jobsAPI.getAllJobs()
      setJobs(response.data)
      setFilteredJobs(response.data)
    } catch {
      toast.error('Failed to load jobs')
    } finally {
      setLoading(false)
    }
  }

  const fetchAppliedJobs = async () => {
    try {
      const response = await applicationsAPI.getUserApplications()
      const appliedSet = new Set(response.data.map(app => app.job?._id))
      setAppliedJobs(appliedSet)
    } catch {
      console.error('Failed to fetch applied jobs')
    }
  }

  const filterJobs = () => {
    let filtered = [...jobs]

    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filters.location) {
      filtered = filtered.filter(job =>
        job.location?.toLowerCase().includes(filters.location.toLowerCase())
      )
    }

    if (filters.type) {
      filtered = filtered.filter(job => job.type === filters.type)
    }

    if (filters.category) {
      filtered = filtered.filter(job =>
        job.category?.toLowerCase().includes(filters.category.toLowerCase())
      )
    }

    if (filters.minSalary) {
      filtered = filtered.filter(job =>
        job.salary?.max >= parseInt(filters.minSalary)
      )
    }

    setFilteredJobs(filtered)
  }

  const handleApply = async (jobId) => {
    if (appliedJobs.has(jobId)) {
      toast.error('Already applied!')
      return
    }

    try {
      await jobsAPI.applyForJob(jobId, {})
      setAppliedJobs(prev => new Set([...prev, jobId]))
      toast.success('Applied successfully!')
    } catch (error) {
      toast.error(error.message || 'Failed to apply')
    }
  }

  const resetFilters = () => {
    setFilters({ location: '', type: '', category: '', minSalary: '' })
    setSearchTerm('')
  }

  if (loading) return <Loader />

  return (
    <div>
      <Navbar />

      <div  className="jobs-container">

        <h1 className="jobs-title">Find Your Next Opportunity</h1>

        {/* Search */}
        <div className="search-bar">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="filter-btn"
          >
            <FaFilter /> Filters
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="filters">
            <div className="filters-grid">

              <input
                placeholder="Location"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              />

              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              >
                <option value="">All Types</option>
                <option value="full-time">Full Time</option>
                <option value="part-time">Part Time</option>
                <option value="contract">Contract</option>
              </select>

              <input
                placeholder="Category"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              />

              <input
                type="number"
                placeholder="Min Salary"
                value={filters.minSalary}
                onChange={(e) => setFilters({ ...filters, minSalary: e.target.value })}
              />
            </div>

            <button className="reset-btn" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}

        {/* Results */}
        <p className="result-count">
          Found {filteredJobs.length} jobs
        </p>

        {/* Jobs */}
        <div className="job-list">
          {filteredJobs.map(job => (
            <JobCard
              key={job._id}
              job={job}
              onApply={handleApply}
              isApplied={appliedJobs.has(job._id)}
            />
          ))}
        </div>

        {/* Empty */}
        {filteredJobs.length === 0 && (
          <div className="empty-box">
            <p>No jobs found</p>
            <button onClick={resetFilters}>Clear Filters</button>
          </div>
        )}

      </div>
    </div>
  )
}

export default UserJobs