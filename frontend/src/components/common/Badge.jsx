import { SEVERITY_COLORS, STATUS_COLORS } from '../../utils/constants.js';
import styles from './Badge.module.css';

export default function Badge({ type, value }) {
  const colors = type === 'severity' ? SEVERITY_COLORS : STATUS_COLORS;
  const color = colors[value] || '#6b7280';

  return (
    <span className={styles.badge} style={{ backgroundColor: color }}>
      {value}
    </span>
  );
}
