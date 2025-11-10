import styles from './Tabs.module.css';

function Tabs({ tabs, onTabChange }) {
  return (
    <div className={styles.tabs}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`${styles.tab} ${tab.active ? styles.active : ''}`}
          onClick={() => onTabChange && onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
