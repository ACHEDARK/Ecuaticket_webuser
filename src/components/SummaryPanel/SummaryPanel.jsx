import styles from './SummaryPanel.module.css';

function SummaryPanel({ title, trip, onContinue, continueLabel = 'Continuar' }) {
  if (!trip) return null;

  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>{title}</h3>

      <div className={styles.tripSummary}>
        <div className={styles.route}>
          <span className={styles.origin}>{trip.origin}</span>
          <span className={styles.arrow}>→</span>
          <span className={styles.destination}>{trip.destination}</span>
        </div>
        <div className={styles.details}>
          <div className={styles.operator}>{trip.operator}</div>
          <div className={styles.schedule}>
            {trip.departureTime} - {trip.arrivalTime}
          </div>
        </div>
        <div className={styles.price}>
          ${trip.price.toFixed(2)}
        </div>
      </div>

      <button className={styles.continueBtn} onClick={onContinue}>
        {continueLabel}
      </button>
    </div>
  );
}

export default SummaryPanel;
