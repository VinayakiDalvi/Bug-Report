import { useNavigate } from 'react-router-dom';
import Badge from '../common/Badge.jsx';
import formatDate from '../../utils/formatDate.js';
import styles from './BugCard.module.css';

export default function BugCard({ bug }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/bugs/${bug.id}`);
  };

  return (
    <div className={styles.card} onClick={handleClick}>
      <h3 className={styles.title}>{bug.title}</h3>
      <div className={styles.badges}>
        <Badge type="severity" value={bug.severity} />
        <Badge type="status" value={bug.status} />
      </div>
      {bug.affectedComponent && (
        <p className={styles.component}>Component: {bug.affectedComponent}</p>
      )}
      <p className={styles.reporter}>
        Reported by {bug.reporter?.name || 'Unknown'} on {formatDate(bug.createdAt)}
      </p>
    </div>
  );
}
