import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';

const CompanyProfile = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <h1>Company Profile</h1>
        <p>Manage your company information and branding here.</p>
      </div>
    </div>
  </div>
);

export default CompanyProfile;