import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';

const MyResume = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <h1>My Resume</h1>
        <p>Upload and manage your resume here.</p>
      </div>
    </div>
  </div>
);

export default MyResume;