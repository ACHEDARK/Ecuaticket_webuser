import styles from './SeatMap.module.css';

function SeatMap({ seats, selectedSeats, onSeatSelect }) {
  const rows = ['1', '2', '3', '4', '5'];
  const cols = ['A', 'B', 'C', 'D'];

  const getSeatStatus = (seatId) => {
    const seat = seats.find(s => s.id === seatId);
    if (!seat) return 'available';
    if (selectedSeats.includes(seatId)) return 'selected';
    return seat.status;
  };

  return (
    <div className={styles.seatMap}>
      <div className={styles.busContainer}>
        <div className={styles.driverArea}>
          <div className={styles.driver}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21H5V13H19V21H21V9Z"/>
            </svg>
            <span>Conductor</span>
          </div>
        </div>

        <div className={styles.seatsGrid}>
          {rows.map(row => (
            <div key={row} className={styles.row}>
              <span className={styles.rowLabel}>{row}</span>
              {cols.map(col => {
                const seatId = `${row}${col}`;
                const status = getSeatStatus(seatId);
                return (
                  <button
                    key={seatId}
                    className={`${styles.seat} ${styles[status]}`}
                    onClick={() => onSeatSelect(seatId)}
                    disabled={status === 'occupied'}
                  >
                    {seatId}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SeatMap;
