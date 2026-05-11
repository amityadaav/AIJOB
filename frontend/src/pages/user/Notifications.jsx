import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';

const Notifications = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <h1>Notifications</h1>
        <p>Your notifications will appear here.</p>
      </div>
    </div>
  </div>
);

export default Notifications;