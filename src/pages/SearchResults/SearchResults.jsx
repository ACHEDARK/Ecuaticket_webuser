import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabs from '../../components/Tabs/Tabs';
import SummaryPanel from '../../components/SummaryPanel/SummaryPanel';
import { trips } from '../../mock/trips';
import styles from './SearchResults.module.css';

function SearchResults() {
  const navigate = useNavigate();
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [filters, setFilters] = useState({
    origin: 'Quito',
    destination: 'Guayaquil',
    date: '2025-10-12',
    passengers: 1,
  });

  const handleSelectTrip = (trip) => {
    setSelectedTrip(trip);
  };

  const handleContinue = () => {
    if (selectedTrip) {
      navigate('/asientos');
    }
  };

  const handleSearch = () => {
    // Mock search functionality
  };

  return (
    <div className={styles.searchResults}>
      <div className={styles.header}>
        <div className={styles.filters}>
          <div className={styles.filterInputs}>
            <input
              type="text"
              placeholder="Origen"
              value={filters.origin}
              onChange={(e) => setFilters({ ...filters, origin: e.target.value })}
            />
            <input
              type="text"
              placeholder="Destino"
              value={filters.destination}
              onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
            />
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters({ ...filters, date: e.target.value })}
            />
            <select
              value={filters.passengers}
              onChange={(e) => setFilters({ ...filters, passengers: parseInt(e.target.value) })}
            >
              <option value={1}>1 pasajero</option>
              <option value={2}>2 pasajeros</option>
              <option value={3}>3 pasajeros</option>
              <option value={4}>4 pasajeros</option>
            </select>
          </div>
          <button className={styles.searchBtn} onClick={handleSearch}>
            Buscar
          </button>
          <button className={styles.optionsBtn}>Opciones</button>
        </div>

        <Tabs
          tabs={[
            { id: 'buscar', label: 'Buscar', active: true },
            { id: 'asientos', label: 'Asientos' },
            { id: 'pasajero', label: 'Pasajero' },
            { id: 'pago', label: 'Pago' },
            { id: 'confirmar', label: 'Confirmar' },
          ]}
          onTabChange={() => {}}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.tripList}>
          {trips.map((trip) => (
            <div key={trip.id} className={styles.tripOption}>
              <div className={styles.tripInfo}>
                <div className={styles.operator}>{trip.operator}</div>
                <div className={styles.route}>
                  {trip.origin} → {trip.destination}
                </div>
                <div className={styles.schedule}>
                  {trip.departureTime} - {trip.arrivalTime}
                </div>
                <div className={styles.features}>
                  {trip.features.map((feature, index) => (
                    <span key={index} className={styles.chip}>
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div className={styles.price}>
                ${trip.price.toFixed(2)}
              </div>
              <button
                className={`${styles.selectBtn} ${selectedTrip?.id === trip.id ? styles.selected : ''}`}
                onClick={() => handleSelectTrip(trip)}
              >
                {selectedTrip?.id === trip.id ? 'Seleccionado' : 'Seleccionar'}
              </button>
            </div>
          ))}
        </div>

        {selectedTrip && (
          <SummaryPanel
            title="Detalles del viaje seleccionados"
            trip={selectedTrip}
            onContinue={handleContinue}
            continueLabel="Continuar"
          />
        )}
      </div>
    </div>
  );
}

export default SearchResults;
