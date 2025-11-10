import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabs from '../../components/Tabs/Tabs';
import PassengerForm from '../../components/PassengerForm/PassengerForm';
import SummaryPanel from '../../components/SummaryPanel/SummaryPanel';
import styles from './Passenger.module.css';

function Passenger() {
  const navigate = useNavigate();
  const [passengers, setPassengers] = useState([
    {
      id: 1,
      name: '',
      lastName: '',
      documentType: 'cedula',
      documentNumber: '',
      phone: '',
      email: '',
    }
  ]);

  const handlePassengerChange = (id, field, value) => {
    setPassengers(prev => prev.map(passenger =>
      passenger.id === id ? { ...passenger, [field]: value } : passenger
    ));
  };

  const handleContinue = () => {
    navigate('/pago');
  };

  const handleBack = () => {
    navigate('/asientos');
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
    <div className={styles.passenger}>
      <div className={styles.header}>
        <Tabs
          tabs={[
            { id: 'buscar', label: 'Buscar' },
            { id: 'asientos', label: 'Asientos' },
            { id: 'pasajero', label: 'Pasajero', active: true },
            { id: 'pago', label: 'Pago' },
            { id: 'confirmar', label: 'Confirmar' },
          ]}
          onTabChange={() => {}}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.formSection}>
          <h2>Información de los Pasajeros</h2>
          {passengers.map((passenger, index) => (
            <PassengerForm
              key={passenger.id}
              passenger={passenger}
              passengerNumber={index + 1}
              onChange={handlePassengerChange}
            />
          ))}
        </div>

        <div className={styles.sidebar}>
          <SummaryPanel
            title="Detalles del viaje"
            trip={mockTrip}
            onContinue={handleContinue}
            continueLabel="Continuar al Pago"
          />

          <div className={styles.actions}>
            <button className={styles.backBtn} onClick={handleBack}>
              Volver
            </button>
            <button className={styles.continueBtn} onClick={handleContinue}>
              Continuar al Pago
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Passenger;
