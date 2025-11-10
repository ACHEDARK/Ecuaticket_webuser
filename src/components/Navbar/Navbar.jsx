import { Link, useLocation, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          🚌 EcuaTicket
        </Link>
        <div className={styles.navLinks}>
          <Link
            to="/"
            className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}
          >
            Inicio
          </Link>
          <Link
            to="/buscar"
            className={`${styles.navLink} ${isActive('/buscar') || isActive('/asientos') || isActive('/pasajero') || isActive('/pago') || isActive('/confirmar') ? styles.active : ''}`}
          >
            Comprar boletos
          </Link>
          <Link
            to="/mis-boletos"
            className={`${styles.navLink} ${isActive('/mis-boletos') ? styles.active : ''}`}
          >
            Mis boletos
          </Link>
        </div>
        <button className={styles.adminBtn} onClick={() => navigate('/login')}>
          Iniciar Sesión
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
