import JobCard from './JobCard';

const RecommendationList = ({ jobs = [], appliedIds = [], onApplied }) => {
  if (jobs.length === 0) return null;

  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <span style={{ fontSize: 18 }}>⭐</span>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>Recommended for You</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Based on your profile and activity</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {jobs.map((job, i) => (
          <JobCard key={job._id} job={job} index={i} appliedIds={appliedIds} onApplied={onApplied} />
        ))}
      </div>
    </div>
  );
};

export default RecommendationList;