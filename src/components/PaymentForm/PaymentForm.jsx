import { useState } from 'react';
import styles from './PaymentForm.module.css';

function PaymentForm({ paymentMethod, onPaymentMethodChange }) {
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
  });

  const handleCardChange = (field, value) => {
    setCardData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles.paymentForm}>
      <div className={styles.paymentMethods}>
        <h3>Método de Pago</h3>
        <div className={styles.methods}>
          <label className={styles.method}>
            <input
              type="radio"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={(e) => onPaymentMethodChange(e.target.value)}
            />
            <span className={styles.methodLabel}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.11 2.89 20 4 20H20C21.11 20 22 19.11 22 18V6C22 4.89 21.11 4 20 4ZM20 18H4V12H20V18ZM20 8H4V6H20V8Z"/>
              </svg>
              Tarjeta de Crédito/Débito
            </span>
          </label>
          <label className={styles.method}>
            <input
              type="radio"
              value="paypal"
              checked={paymentMethod === 'paypal'}
              onChange={(e) => onPaymentMethodChange(e.target.value)}
            />
            <span className={styles.methodLabel}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.622 1.566 1.035.974 1.481 2.408 1.34 3.948-.028.394-.104.773-.216 1.137l-.105.31h-.034c-.669-.36-1.622-.699-2.837-.699h-3.06c-.503 0-.951.382-1.033.901l-1.451 9.396a.64.64 0 0 1-.633.54H7.076z"/>
              </svg>
              PayPal
            </span>
          </label>
        </div>
      </div>

      {paymentMethod === 'card' && (
        <div className={styles.cardForm}>
          <h3>Información de la Tarjeta</h3>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label className={styles.label}>Número de Tarjeta *</label>
              <input
                type="text"
                className={styles.input}
                value={cardData.number}
                onChange={(e) => handleCardChange('number', e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Fecha de Expiración *</label>
              <input
                type="text"
                className={styles.input}
                value={cardData.expiry}
                onChange={(e) => handleCardChange('expiry', e.target.value)}
                placeholder="MM/AA"
                maxLength="5"
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>CVV *</label>
              <input
                type="text"
                className={styles.input}
                value={cardData.cvv}
                onChange={(e) => handleCardChange('cvv', e.target.value)}
                placeholder="123"
                maxLength="4"
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Nombre en la Tarjeta *</label>
              <input
                type="text"
                className={styles.input}
                value={cardData.name}
                onChange={(e) => handleCardChange('name', e.target.value)}
                placeholder="Nombre completo"
                required
              />
            </div>
          </div>
        </div>
      )}

      {paymentMethod === 'paypal' && (
        <div className={styles.paypalInfo}>
          <div className={styles.paypalNotice}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.622 1.566 1.035.974 1.481 2.408 1.34 3.948-.028.394-.104.773-.216 1.137l-.105.31h-.034c-.669-.36-1.622-.699-2.837-.699h-3.06c-.503 0-.951.382-1.033.901l-1.451 9.396a.64.64 0 0 1-.633.54H7.076z"/>
            </svg>
            <p>Serás redirigido a PayPal para completar el pago de forma segura.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaymentForm;
