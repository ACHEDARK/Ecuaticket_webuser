import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DevicePairingCard from '../../components/DevicePairingCard/DevicePairingCard';
import styles from './PairDevice.module.css';
import { pairing } from '../../mock/pairing';

function PairDevice() {
  const navigate = useNavigate();
  const [selectedDevice, setSelectedDevice] = useState(null);

  const handleDeviceSelect = (device) => {
    setSelectedDevice(device);
  };

  const handlePair = () => {
    if (selectedDevice) {
      // In a real app, this would make an API call to pair the device
      alert(`Dispositivo ${selectedDevice.name} emparejado exitosamente!`);
      navigate('/');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className={styles.pairDevice}>
      <div className={styles.header}>
        <h1>Emparejar Dispositivo</h1>
        <p>Conecta tu dispositivo móvil para una experiencia mejorada</p>
      </div>

      <div className={styles.content}>
        <div className={styles.instructions}>
          <h2>¿Cómo emparejar?</h2>
          <ol>
            <li>Abre la app EcuaTicket en tu dispositivo móvil</li>
            <li>Ve a la sección "Emparejar Dispositivo"</li>
            <li>Escanea el código QR que aparecerá abajo</li>
            <li>Selecciona tu dispositivo de la lista</li>
            <li>Confirma el emparejamiento</li>
          </ol>
        </div>

        <div className={styles.qrSection}>
          <div className={styles.qrPlaceholder}>
            <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7ZM7 11H9V13H7V11ZM15 11H17V13H15V11ZM7 15H9V17H7V15ZM11 15H13V17H11V15ZM15 15H17V17H15V17Z"/>
            </svg>
            <p>Código QR generado</p>
          </div>
        </div>

        <div className={styles.devicesSection}>
          <h2>Dispositivos Disponibles</h2>
          <div className={styles.devicesGrid}>
            {pairing.devices.map(device => (
              <DevicePairingCard
                key={device.id}
                device={device}
                isSelected={selectedDevice?.id === device.id}
                onSelect={handleDeviceSelect}
              />
            ))}
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.backBtn} onClick={handleBack}>
            Cancelar
          </button>
          <button
            className={styles.pairBtn}
            onClick={handlePair}
            disabled={!selectedDevice}
          >
            Emparejar Dispositivo
          </button>
        </div>
      </div>
    </div>
  );
}

export default PairDevice;
