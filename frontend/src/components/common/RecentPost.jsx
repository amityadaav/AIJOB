import React from 'react'
import Navbar from './Navbar'

function RecentPost() {
  return (
    <>
    <Navbar />
    <div className='RecentPost-container'>
        <h2>Recent Posts</h2>
        <p>Check out the latest job postings from top companies!</p>
        {/* Here you can add a list of recent job posts */}
    </div>
    </>
  )
}

export default RecentPost
