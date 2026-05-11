import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';

const Shortlisted = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <h1>Shortlisted Applicants</h1>
        <p>Candidates you have shortlisted will appear here.</p>
      </div>
    </div>
  </div>
);

export default Shortlisted;