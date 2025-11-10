import React from 'react';
import styles from './TerminalMap.module.css';

const TerminalMap = () => {

  return (
    <div className={styles.terminalMap}>
      <div className={styles.mapHeader}>
        <h3>Ubicación de la Terminal</h3>
        <p>Terminal Terrestre Quitumbe - Quito, Ecuador</p>
      </div>

      <div className={styles.mapContainer}>
        <div className={styles.googleMap}>
          <div style={{width: '100%', height: '100%', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px'}}>
            <div style={{textAlign: 'center', color: '#666'}}>
              <div style={{fontSize: '48px', marginBottom: '16px'}}>🗺️</div>
              <h3 style={{margin: '0 0 8px 0', color: '#333'}}>Mapa no disponible</h3>
              <p style={{margin: '0', fontSize: '14px'}}>Terminal Terrestre Quitumbe<br/>Av. Quitumbe Ñan, Quito</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mapInfo}>
        <div className={styles.infoItem}>
          <div className={styles.infoIcon}>📍</div>
          <div>
            <h4>Dirección</h4>
            <p>Av. Quitumbe Ñan, Quito 170102</p>
          </div>
        </div>
        <div className={styles.infoItem}>
          <div className={styles.infoIcon}>🚌</div>
          <div>
            <h4>Transporte</h4>
            <p>Metro, buses urbanos, taxis</p>
          </div>
        </div>
        <div className={styles.infoItem}>
          <div className={styles.infoIcon}>⏰</div>
          <div>
            <h4>Horarios</h4>
            <p>24 horas - Servicios continuos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerminalMap;
