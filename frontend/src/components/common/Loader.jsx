import './Loader.css';

const Loader = ({ overlay = false, size = 'md' }) => {
  const spinner = <div className="loader-spinner" style={size === 'sm' ? { width: 20, height: 20 } : {}} />;

  if (overlay) {
    return (
      <div className="loader-overlay">
        <div className="loader-dots">
          <span /><span /><span />
        </div>
      </div>
    );
  }

  return <div className="loader-inline">{spinner}</div>;
};

export default Loader;