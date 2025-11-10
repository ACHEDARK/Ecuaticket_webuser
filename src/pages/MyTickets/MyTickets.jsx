import { useState } from 'react';
import TicketCard from '../../components/TicketCard/TicketCard';
import styles from './MyTickets.module.css';
import { tickets } from '../../mock/tickets';

function MyTickets() {
  const [activeTab, setActiveTab] = useState('active');

  const filteredTickets = tickets.filter(ticket => {
    if (activeTab === 'active') return ticket.status === 'active';
    if (activeTab === 'used') return ticket.status === 'used';
    if (activeTab === 'expired') return ticket.status === 'expired';
    return true;
  });

  return (
    <div className={styles.myTickets}>
      <div className={styles.header}>
        <h1>Mis Tickets</h1>
        <p>Gestiona tus boletos de bus</p>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'active' ? styles.active : ''}`}
          onClick={() => setActiveTab('active')}
        >
          Activos ({tickets.filter(t => t.status === 'active').length})
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'used' ? styles.active : ''}`}
          onClick={() => setActiveTab('used')}
        >
          Usados ({tickets.filter(t => t.status === 'used').length})
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'expired' ? styles.active : ''}`}
          onClick={() => setActiveTab('expired')}
        >
          Expirados ({tickets.filter(t => t.status === 'expired').length})
        </button>
      </div>

      <div className={styles.ticketsGrid}>
        {filteredTickets.length > 0 ? (
          filteredTickets.map(ticket => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))
        ) : (
          <div className={styles.emptyState}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 7H18V6C18 4.89 17.11 4 16 4H8C6.89 4 6 4.89 6 6V7H5C3.89 7 3.01 7.89 3.01 9L3 19C3 20.11 3.89 21 5 21H19C20.11 21 21 20.11 21 19V9C21 7.89 20.11 7 19 7ZM16 7H8V6H16V7Z"/>
            </svg>
            <h3>No hay tickets {activeTab === 'active' ? 'activos' : activeTab === 'used' ? 'usados' : 'expirados'}</h3>
            <p>Cuando compres un boleto, aparecerá aquí.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyTickets;
