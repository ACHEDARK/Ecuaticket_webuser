import styles from './TicketCard.module.css';

function TicketCard({ ticket }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return '#10b981';
      case 'used':
        return '#6b7280';
      case 'expired':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Activo';
      case 'used':
        return 'Usado';
      case 'expired':
        return 'Expirado';
      default:
        return 'Desconocido';
    }
  };

  return (
    <div className={styles.ticketCard}>
      <div className={styles.ticketHeader}>
        <div className={styles.statusBadge} style={{ backgroundColor: getStatusColor(ticket.status) }}>
          {getStatusText(ticket.status)}
        </div>
        <div className={styles.ticketId}>
          {ticket.id}
        </div>
      </div>

      <div className={styles.ticketContent}>
        <div className={styles.route}>
          <div className={styles.origin}>
            <span className={styles.city}>{ticket.origin}</span>
            <span className={styles.time}>{formatTime(ticket.departureTime)}</span>
          </div>
          <div className={styles.arrow}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"/>
            </svg>
          </div>
          <div className={styles.destination}>
            <span className={styles.city}>{ticket.destination}</span>
            <span className={styles.time}>{formatTime(ticket.arrivalTime)}</span>
          </div>
        </div>

        <div className={styles.ticketDetails}>
          <div className={styles.detail}>
            <span className={styles.label}>Fecha:</span>
            <span className={styles.value}>{formatDate(ticket.date)}</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.label}>Asiento:</span>
            <span className={styles.value}>{ticket.seat}</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.label}>Operador:</span>
            <span className={styles.value}>{ticket.operator}</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.label}>Total:</span>
            <span className={styles.value}>${ticket.price.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className={styles.ticketActions}>
        <button className={styles.actionBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V16H16V18ZM16 14H8V12H16V14ZM13 9V3.5L18.5 9H13Z"/>
          </svg>
          PDF
        </button>
        <button className={styles.actionBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 16.08C17.24 16.08 16.56 16.38 16.04 16.85L8.91 12.7C8.96 12.47 9 12.24 9 12S8.96 11.53 8.91 11.3L15.96 7.19C16.5 7.69 17.21 8 18 8C19.66 8 21 6.66 21 5S19.66 2 18 2 15 3.34 15 5C15 5.24 15.04 5.47 15.09 5.7L8.04 9.81C7.5 9.31 6.79 9 6 9C4.34 9 3 10.34 3 12S4.34 15 6 15C6.79 15 7.5 14.69 8.04 14.19L15.16 18.34C15.11 18.55 15.08 18.77 15.08 19C15.08 20.61 16.39 21.91 18 21.91S20.92 20.61 20.92 19C20.92 17.39 19.61 16.08 18 16.08Z"/>
          </svg>
          Compartir
        </button>
        <button className={styles.actionBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z"/>
          </svg>
          Ver boleto
        </button>
        {ticket.status === 'active' && (
          <button className={styles.actionBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z"/>
            </svg>
            Cambiar
          </button>
        )}
        {ticket.status === 'active' && (
          <button className={styles.actionBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"/>
            </svg>
            Reenviar
          </button>
        )}
      </div>
    </div>
  );
}

export default TicketCard;
