import { useEffect, useState } from 'react';

import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import UserManagement from '../../components/admin/UserManagement';
import Loader from '../../components/common/Loader';

import { adminAPI } from '../../api/endpoints';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load Users
  const load = async () => {
    setLoading(true);

    try {
      const res = await adminAPI.getAllUsers();

      setUsers(res.data.users || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="page-layout">
      <Sidebar />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Navbar />

        <div className="page-content">
          {loading ? (
            <Loader />
          ) : (
            <UserManagement
              users={users}
              onUpdate={load}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersPage;