import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';

const Messages = () => (
  <div className="page-layout">
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      <div className="page-content">
        <h1>Messages</h1>
        <p>Your conversations with applicants will appear here.</p>
      </div>
    </div>
  </div>
);

export default Messages;