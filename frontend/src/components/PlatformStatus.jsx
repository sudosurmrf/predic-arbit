import './PlatformStatus.css';

const PlatformStatus = ({ platforms }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'inactive':
        return 'status-inactive';
      case 'error':
        return 'status-error';
      default:
        return '';
    }
  };

  return (
    <div className="platform-status">
      {platforms.map((platform) => (
        <div key={platform.id} className="platform-card">
          <div className="platform-header">
            <h3>{platform.name}</h3>
            <span className={`status-badge ${getStatusColor(platform.status)}`}>
              {platform.status}
            </span>
          </div>
          <div className="platform-details">
            <div className="detail-row">
              <span className="detail-label">API:</span>
              <span className="detail-value">
                {platform.hasApi ? 'Available' : 'Not Available'}
              </span>
            </div>
            {platform.requiresScraping && (
              <div className="detail-row">
                <span className="detail-label">Method:</span>
                <span className="detail-value">Web Scraping</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlatformStatus;