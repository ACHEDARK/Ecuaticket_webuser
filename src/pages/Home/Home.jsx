import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../../components/SearchBar/SearchBar';
import TripCard from '../../components/TripCard/TripCard';
import TerminalMap from '../../components/TerminalMap/TerminalMap';
import { trips, upcomingTrips } from '../../mock/trips';
import styles from './Home.module.css';

function Home() {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    origin: '',
    destination: '',
    date: '',
    passengers: 1,
  });

  const handleSearch = () => {
    navigate('/buscar');
  };

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <h1>Viaja cómodo y seguro</h1>
        <p className={styles.heroSubtitle}>La mejor manera de viajar por Ecuador</p>
        <SearchBar
          data={searchData}
          onChange={setSearchData}
          onSearch={handleSearch}
        />
      </section>

      <section className={styles.upcoming}>
        <h2>Saliendo pronto</h2>
        <div className={styles.tripGrid}>
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </section>

      <section className={styles.nextTrip}>
        <h2>Estado de tu próximo viaje</h2>
        <div className={styles.nextTripCard}>
          <div className={styles.tripInfo}>
            <span className={styles.status}>Confirmado</span>
            <h3>{upcomingTrips[0].origin} → {upcomingTrips[0].destination}</h3>
            <p>{upcomingTrips[0].date} {upcomingTrips[0].departureTime}</p>
            <p>Asiento {upcomingTrips[0].seat}</p>
            <p>ID: {upcomingTrips[0].ticketId}</p>
          </div>
          <div className={styles.actions}>
            <button className={styles.secondaryBtn}>PDF</button>
            <button className={styles.primaryBtn}>Mostrar QR</button>
          </div>
        </div>
      </section>

      <section className={styles.map}>
        <h2>Terminal Quito-Quitumbe</h2>
        <TerminalMap />
      </section>

      <section className={styles.tips}>
        <h2>Consejos útiles</h2>
        <ul className={styles.tipsList}>
          <li>📋 Llega 30 minutos antes</li>
          <li>🆔 Documento requerido: DNI o Pasaporte</li>
          <li>🎫 Cambios hasta 24h antes</li>
          <li>🚫 No se permiten mascotas</li>
        </ul>
      </section>
    </div>
  );
}

export default Home;
