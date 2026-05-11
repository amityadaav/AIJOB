import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import JobPostForm from '../../components/recruiter/JobPostForm';
import './PostJob.css';

const PostJob = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <JobPostForm />
      </div>
    </div>
  </div>
);

export default PostJob;