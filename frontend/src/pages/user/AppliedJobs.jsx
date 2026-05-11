import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';

const AppliedJobs = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <h1>Applied Jobs</h1>
        <p>Jobs you have applied to will appear here.</p>
      </div>
    </div>
  </div>
);

export default AppliedJobs;