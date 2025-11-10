import { useNavigate } from 'react-router-dom';
import Tabs from '../../components/Tabs/Tabs';
import styles from './Confirm.module.css';

function Confirm() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleViewTickets = () => {
    navigate('/mis-tickets');
  };

  const mockBooking = {
    id: 'BK-2024-001',
    trip: {
      origin: 'Quito',
      destination: 'Guayaquil',
      departureTime: '08:30',
      arrivalTime: '10:30',
      operator: 'AndesBus',
      date: '2024-01-15',
    },
    passenger: {
      name: 'Juan Pérez',
      document: '1234567890',
    },
    seats: ['2C'],
    total: 18.50,
  };

  return (
    <div className={styles.confirm}>
      <div className={styles.header}>
        <Tabs
          tabs={[
            { id: 'buscar', label: 'Buscar' },
            { id: 'asientos', label: 'Asientos' },
            { id: 'pasajero', label: 'Pasajero' },
            { id: 'pago', label: 'Pago' },
            { id: 'confirmar', label: 'Confirmar', active: true },
          ]}
          onTabChange={() => {}}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"/>
            </svg>
          </div>

          <h1>¡Compra Exitosa!</h1>
          <p>Tu boleto ha sido reservado correctamente.</p>

          <div className={styles.bookingDetails}>
            <div className={styles.detail}>
              <span className={styles.label}>Código de Reserva:</span>
              <span className={styles.value}>{mockBooking.id}</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Ruta:</span>
              <span className={styles.value}>
                {mockBooking.trip.origin} → {mockBooking.trip.destination}
              </span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Fecha y Hora:</span>
              <span className={styles.value}>
                {mockBooking.trip.date} - {mockBooking.trip.departureTime}
              </span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Operador:</span>
              <span className={styles.value}>{mockBooking.trip.operator}</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Asientos:</span>
              <span className={styles.value}>{mockBooking.seats.join(', ')}</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Total Pagado:</span>
              <span className={styles.value}>${mockBooking.total.toFixed(2)}</span>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.secondaryBtn} onClick={handleGoHome}>
              Ir al Inicio
            </button>
            <button className={styles.primaryBtn} onClick={handleViewTickets}>
              Ver Mis Tickets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Confirm;
