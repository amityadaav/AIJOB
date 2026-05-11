import './DashboardStats.css';

const StatCard = ({ label, value, icon, bg, change, changeLabel }) => (
  <div className="stat-card">
    <div className="stat-card-header">
      <span className="stat-card-label">{label}</span>
      <div className="stat-card-icon" style={{ background: bg }}>{icon}</div>
    </div>
    <div className="stat-card-value">{value}</div>
    {change !== undefined && (
      <div className={`stat-card-change ${change >= 0 ? 'stat-change-up' : 'stat-change-down'}`}>
        {change >= 0 ? '▲' : '▼'} {Math.abs(change)}% {changeLabel}
      </div>
    )}
  </div>
);

const DashboardStats = ({ stats = {} }) => {
  const {
    totalUsers = 0,
    totalJobs = 0,
    totalApplications = 0,
    totalRecruiters = 0,
  } = stats;

  return (
    <div className="stats-grid">
      <StatCard
        label="Total Users"
        value={totalUsers.toLocaleString()}
        icon="👤"
        bg="rgba(110,91,255,0.12)"
        change={12}
        changeLabel="this month"
      />
      <StatCard
        label="Active Jobs"
        value={totalJobs.toLocaleString()}
        icon="💼"
        bg="rgba(56,189,248,0.12)"
        change={8}
        changeLabel="this week"
      />
      <StatCard
        label="Applications"
        value={totalApplications.toLocaleString()}
        icon="📄"
        bg="rgba(34,211,122,0.12)"
        change={21}
        changeLabel="this month"
      />
      <StatCard
        label="Recruiters"
        value={totalRecruiters.toLocaleString()}
        icon="🏢"
        bg="rgba(245,197,66,0.12)"
        change={5}
        changeLabel="this week"
      />
    </div>
  );
};

export default DashboardStats;