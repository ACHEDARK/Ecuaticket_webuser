import styles from './PassengerForm.module.css';

function PassengerForm({ passenger, passengerNumber, onChange }) {
  const handleInputChange = (field, value) => {
    onChange(passenger.id, field, value);
  };

  return (
    <div className={styles.passengerForm}>
      <h3 className={styles.title}>Pasajero {passengerNumber}</h3>

      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label className={styles.label}>Nombres *</label>
          <input
            type="text"
            className={styles.input}
            value={passenger.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Ingrese sus nombres"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Apellidos *</label>
          <input
            type="text"
            className={styles.input}
            value={passenger.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            placeholder="Ingrese sus apellidos"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Tipo de Documento *</label>
          <select
            className={styles.select}
            value={passenger.documentType}
            onChange={(e) => handleInputChange('documentType', e.target.value)}
            required
          >
            <option value="cedula">Cédula</option>
            <option value="pasaporte">Pasaporte</option>
            <option value="ruc">RUC</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Número de Documento *</label>
          <input
            type="text"
            className={styles.input}
            value={passenger.documentNumber}
            onChange={(e) => handleInputChange('documentNumber', e.target.value)}
            placeholder="Ingrese número de documento"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Teléfono *</label>
          <input
            type="tel"
            className={styles.input}
            value={passenger.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="0999999999"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Correo Electrónico *</label>
          <input
            type="email"
            className={styles.input}
            value={passenger.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="correo@ejemplo.com"
            required
          />
        </div>
      </div>
    </div>
  );
}

export default PassengerForm;
