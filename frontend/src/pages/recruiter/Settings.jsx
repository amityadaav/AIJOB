import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';

const RecruiterSettings = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <h1>Settings</h1>
        <p>Manage your account preferences here.</p>
      </div>
    </div>
  </div>
);

export default RecruiterSettings;