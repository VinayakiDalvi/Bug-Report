import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import { ROLES } from '../../utils/constants.js';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <Link to="/dashboard" className={styles.logo}>
          🐛 BugPilot
        </Link>
      </div>
      <div className={styles.center}>
        <Link to="/dashboard">Dashboard</Link>
        {user?.role === ROLES.DEVELOPER && <Link to="/my-reports">My Reports</Link>}
      </div>
      <div className={styles.right}>
        <span className={styles.user}>
          Hi, {user?.name} ({user?.role})
        </span>
        <button onClick={logout} className={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}
