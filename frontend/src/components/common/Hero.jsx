// import React from 'react'
// import './Hero.css'
// import Navbar from './Navbar'

// function Hero() {
//   return (
//     <>
//       <Navbar />

//       <section className="hero">
//         <div className="hero-content">
          
//           <p className="hero-tag">#1 Job Portal Website</p>

//           <h1>
//             Find Your <span>Dream Job</span> <br />
//             With Ease
//           </h1>

//           <p className="hero-desc">
//             Discover thousands of job opportunities from top companies
//             and build your future career today.
//           </p>

//           <div className="hero-search">
//             <input type="text" placeholder="Job title or keyword" />
//             <input type="text" placeholder="Location" />
//             <button>Search Job</button>
//           </div>

//           <div className="hero-stats">
//             <div>
//               <h2>10K+</h2>
//               <p>Active Jobs</p>
//             </div>

//             <div>
//               <h2>5K+</h2>
//               <p>Companies</p>
//             </div>

//             <div>
//               <h2>20K+</h2>
//               <p>Candidates</p>
//             </div>
//           </div>

//         </div>

//         <div className="hero-image">
//           <img
//             src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
//             alt="hero"
//           />
//         </div>
//       </section>
//     </>
//   )
// }

// export default Hero

import React from "react";
import Navbar from "./Navbar";
import "./Hero.css";

function Hero() {
  return (
    <div className="hero-wrapper">

      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <section className="hero">

        <div className="hero-badge">
          ✨ FIND YOUR DREAM JOB
        </div>

        <h1>
          Meet. Collaborate. Hire. <br />
          Finally all in one place.
        </h1>

        <p>
          Instantly connect, collaborate, & work with verified talents
        </p>

        {/* Buttons */}
        <div className="hero-buttons">
          <button className="primary-btn">
            Get Early Access
          </button>

          <button className="secondary-btn">
            Reserve My Spot ↗
          </button>
        </div>

        {/* Cards */}
        <div className="hero-cards">

          {/* Left Grid */}
          <div className="left-grid">

            <div className="small-card">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
                alt=""
              />
              <span>Project Manager</span>
            </div>

            <div className="small-card">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                alt=""
              />
              <span>Social Media</span>
            </div>

            <div className="small-card">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                alt=""
              />
              <span>Brand Designer</span>
            </div>

            <div className="small-card">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt=""
              />
              <span>Human Resources</span>
            </div>

            <div className="stats-row">
              <div>
                <h2>300+</h2>
                <p>Corporate Clients</p>
              </div>

              <div>
                <h2>95%</h2>
                <p>Clients Satisfaction</p>
              </div>
            </div>

          </div>

          {/* Center Card */}
          <div className="center-card">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt=""
            />

            <div className="center-overlay">
              <span>● Quality Assurance</span>
              <span>🇫🇷</span>
            </div>

            <div className="creative-box">
              <div className="avatars">
                <img src="https://i.pravatar.cc/40?img=1" alt="" />
                <img src="https://i.pravatar.cc/40?img=2" alt="" />
                <img src="https://i.pravatar.cc/40?img=3" alt="" />
              </div>

              <p>5,000+ Creatives Already</p>
            </div>
          </div>

          {/* Right Card */}
          <div className="right-card">
            <img
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f"
              alt=""
            />

            <div className="review-box">
              <div className="stars">★★★★★</div>

              <p>
                Loved Working Together - The Photos Turned
                Out Even Better Than Expected
              </p>

              <span>Linda White</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Hero;