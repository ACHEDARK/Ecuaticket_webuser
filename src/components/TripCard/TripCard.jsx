import { useNavigate } from 'react-router-dom';
import styles from './TripCard.module.css';

function TripCard({ trip }) {
  const navigate = useNavigate();

  const handleDetails = () => {
    // Navigate to search results with this trip selected
    navigate('/buscar');
  };

  const handleBuy = () => {
    // Navigate to search results and select this trip
    navigate('/buscar');
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.route}>
          <span className={styles.origin}>{trip.origin}</span>
          <span className={styles.arrow}>→</span>
          <span className={styles.destination}>{trip.destination}</span>
        </div>
        <div className={styles.time}>
          {trip.departureTime} - {trip.arrivalTime}
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.operator}>{trip.operator}</div>
        <div className={styles.features}>
          {trip.features.map((feature, index) => (
            <span key={index} className={styles.feature}>
              {feature}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.price}>
          ${trip.price.toFixed(2)}
        </div>
        <div className={styles.actions}>
          <button className={styles.detailsBtn} onClick={handleDetails}>
            Detalles
          </button>
          <button className={styles.buyBtn} onClick={handleBuy}>
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}

export default TripCard;
