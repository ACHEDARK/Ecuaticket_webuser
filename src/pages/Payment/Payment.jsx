import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabs from '../../components/Tabs/Tabs';
import PaymentForm from '../../components/PaymentForm/PaymentForm';
import SummaryPanel from '../../components/SummaryPanel/SummaryPanel';
import styles from './Payment.module.css';

function Payment() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleContinue = () => {
    navigate('/confirmar');
  };

  const handleBack = () => {
    navigate('/pasajero');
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
    <div className={styles.payment}>
      <div className={styles.header}>
        <Tabs
          tabs={[
            { id: 'buscar', label: 'Buscar' },
            { id: 'asientos', label: 'Asientos' },
            { id: 'pasajero', label: 'Pasajero' },
            { id: 'pago', label: 'Pago', active: true },
            { id: 'confirmar', label: 'Confirmar' },
          ]}
          onTabChange={() => {}}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.formSection}>
          <h2>Información de Pago</h2>
          <PaymentForm
            paymentMethod={paymentMethod}
            onPaymentMethodChange={setPaymentMethod}
          />
        </div>

        <div className={styles.sidebar}>
          <SummaryPanel
            title="Resumen de Compra"
            trip={mockTrip}
            onContinue={handleContinue}
            continueLabel="Confirmar Compra"
          />

          <div className={styles.actions}>
            <button className={styles.backBtn} onClick={handleBack}>
              Volver
            </button>
            <button className={styles.continueBtn} onClick={handleContinue}>
              Confirmar Compra
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
