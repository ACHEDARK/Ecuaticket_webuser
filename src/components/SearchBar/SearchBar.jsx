import styles from './SearchBar.module.css';

function SearchBar({ data, onChange, onSearch }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className={styles.searchBar}>
      <div className={styles.inputs}>
        <div className={styles.inputGroup}>
          <label>Origen</label>
          <input
            type="text"
            placeholder="Ciudad de origen"
            value={data.origin}
            onChange={(e) => handleChange('origin', e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Destino</label>
          <input
            type="text"
            placeholder="Ciudad de destino"
            value={data.destination}
            onChange={(e) => handleChange('destination', e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Fecha</label>
          <input
            type="date"
            value={data.date}
            onChange={(e) => handleChange('date', e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Pasajeros</label>
          <select
            value={data.passengers}
            onChange={(e) => handleChange('passengers', parseInt(e.target.value))}
          >
            <option value={1}>1 pasajero</option>
            <option value={2}>2 pasajeros</option>
            <option value={3}>3 pasajeros</option>
            <option value={4}>4 pasajeros</option>
          </select>
        </div>
      </div>
      <button className={styles.searchBtn} onClick={onSearch}>
        Buscar buses
      </button>
    </div>
  );
}

export default SearchBar;
