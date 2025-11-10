import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabs from '../../components/Tabs/Tabs';
import SeatMap from '../../components/SeatMap/SeatMap';
import SummaryPanel from '../../components/SummaryPanel/SummaryPanel';
import { seats } from '../../mock/seats';
import styles from './SeatSelection.module.css';

function SeatSelection() {
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState(['2C']); // Default selection

  const handleSeatSelect = (seatId) => {
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      } else if (prev.length < 4) {
        return [...prev, seatId];
      }
      return prev;
    });
  };

  const handleContinue = () => {
    navigate('/pasajero');
  };

  const handleBack = () => {
    navigate('/buscar');
  };

  const mockTrip = {
    id: 1,
    origin: 'Quito',
    destination: 'Guayaquil',
    departureTime: '08:30',
    arrivalTime: '10:30',
    operator: 'AndesBus',
    price: 18.50,
  };

  return (
    <div className={styles.seatSelection}>
      <div className={styles.header}>
        <Tabs
          tabs={[
            { id: 'buscar', label: 'Buscar' },
            { id: 'asientos', label: 'Asientos', active: true },
            { id: 'pasajero', label: 'Pasajero' },
            { id: 'pago', label: 'Pago' },
            { id: 'confirmar', label: 'Confirmar' },
          ]}
          onTabChange={() => {}}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.seatSection}>
          <SeatMap
            seats={seats}
            selectedSeats={selectedSeats}
            onSeatSelect={handleSeatSelect}
          />

          <div className={styles.legend}>
            <div className={styles.legendItem}>
              <div className={`${styles.seatIcon} ${styles.available}`}></div>
              <span>Disponible</span>
            </div>
            <div className={styles.legendItem}>
              <div className={`${styles.seatIcon} ${styles.selected}`}></div>
              <span>Seleccionado</span>
            </div>
            <div className={styles.legendItem}>
              <div className={`${styles.seatIcon} ${styles.occupied}`}></div>
              <span>Ocupado</span>
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <SummaryPanel
            title="Detalles del viaje seleccionados"
            trip={mockTrip}
            onContinue={handleContinue}
            continueLabel="Continuar"
          />

          <div className={styles.selectedSeats}>
            <h3>Asientos seleccionados</h3>
            <div className={styles.seatsList}>
              {selectedSeats.map(seat => (
                <div key={seat} className={styles.selectedSeat}>
                  Asiento {seat}
                </div>
              ))}
            </div>
            <div className={styles.total}>
              <span>Total parcial:</span>
              <span>${(mockTrip.price * selectedSeats.length).toFixed(2)}</span>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.backBtn} onClick={handleBack}>
              Volver
            </button>
            <button className={styles.continueBtn} onClick={handleContinue}>
              Continuar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeatSelection;
