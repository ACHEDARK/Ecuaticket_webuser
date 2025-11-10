import styles from './DevicePairingCard.module.css';

function DevicePairingCard({ device, isSelected, onSelect }) {
  const handleClick = () => {
    onSelect(device);
  };

  return (
    <div
      className={`${styles.deviceCard} ${isSelected ? styles.selected : ''}`}
      onClick={handleClick}
    >
      <div className={styles.deviceIcon}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17 1.01L7 1C5.9 1 5 1.9 5 3V21C5 22.1 5.9 23 7 23H17C18.1 23 19 22.1 19 21V3C19 1.9 18.1 1.01 17 1.01ZM17 19H7V5H17V19Z"/>
        </svg>
      </div>

      <div className={styles.deviceInfo}>
        <h3 className={styles.deviceName}>{device.name}</h3>
        <p className={styles.deviceType}>{device.type}</p>
        <p className={styles.deviceStatus}>
          {device.status === 'online' ? 'En línea' : 'Fuera de línea'}
        </p>
      </div>

      <div className={styles.selectionIndicator}>
        {isSelected && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z"/>
          </svg>
        )}
      </div>
    </div>
  );
}

export default DevicePairingCard;
