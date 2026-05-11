import { useState } from 'react';
import './UserManagement.css';
import { getInitials } from '../../utils/helpers';
import { adminAPI } from '../../api/endpoints';

const SearchIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ROLES = ['user', 'recruiter', 'admin'];

const UserManagement = ({ users = [], onUpdate }) => {
  const [search, setSearch] = useState('');
  const [loadingId, setLoadingId] = useState(null);

  // Filter Users
  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  // Update User Role
  const handleRoleChange = async (userId, role) => {
    setLoadingId(userId);

    try {
      await adminAPI.updateUserRole(userId, role);

      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to update role');
    } finally {
      setLoadingId(null);
    }
  };

  // Delete User
  const handleDelete = async (userId) => {
    const confirmDelete = window.confirm(
      'Delete this user permanently?'
    );

    if (!confirmDelete) return;

    setLoadingId(userId);

    try {
      await adminAPI.deleteUser(userId);

      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to delete user');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="user-management">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="section-title">User Management</div>

          <div className="section-subtitle">
            {users.length} total users
          </div>
        </div>

        {/* Search */}
        <div className="search-bar">
          <SearchIcon />

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="users-table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4}>
                  <div className="empty-state">
                    No users found
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((u) => (
                <tr key={u._id}>
                  {/* User */}
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar">
                        {getInitials(u.name)}
                      </div>

                      <div>
                        <div className="user-name">
                          {u.name}
                        </div>

                        <div className="user-email">
                          {u.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td>
                    <select
                      value={u.role}
                      disabled={loadingId === u._id}
                      onChange={(e) =>
                        handleRoleChange(
                          u._id,
                          e.target.value
                        )
                      }
                      className={`role-badge role-${u.role}`}
                      style={{
                        cursor: 'pointer',
                        border: 'none',
                        background: 'transparent',
                        fontFamily: 'inherit',
                      }}
                    >
                      {ROLES.map((role) => (
                        <option
                          key={role}
                          value={role}
                        >
                          {role}
                        </option>
                      ))}
                    </select>
                  </td>

                  {/* Joined Date */}
                  <td
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '13px',
                    }}
                  >
                    {new Date(
                      u.createdAt
                    ).toLocaleDateString()}
                  </td>

                  {/* Actions */}
                  <td>
                    <div className="table-actions">
                      <button
                        className="action-btn danger"
                        disabled={loadingId === u._id}
                        onClick={() =>
                          handleDelete(u._id)
                        }
                      >
                        {loadingId === u._id
                          ? 'Processing...'
                          : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;