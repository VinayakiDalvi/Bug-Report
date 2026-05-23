import { useState } from 'react';
import Badge from '../common/Badge.jsx';
import styles from './BugReportCard.module.css';

export default function BugReportCard({ bug, report, onUpdate, onRemove }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    status: report.status || 'IN_PROGRESS',
    notes: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onUpdate(report.id, formData);
    setShowForm(false);
  };

  const handleRemove = () => {
    if (window.confirm('Are you sure you want to remove this bug from your report?')) {
      onRemove(report.id);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>{bug.title}</h3>
        <div className={styles.badges}>
          <Badge type="severity" value={bug.severity} />
          <Badge type="status" value={report.status} />
        </div>
      </div>

      {showForm ? (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.group}>
            <label>Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
            </select>
          </div>
          <div className={styles.group}>
            <label>Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>
          <div className={styles.actions}>
            <button type="submit">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className={styles.cancel}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.actions}>
          <button onClick={() => setShowForm(true)}>Update</button>
          <button onClick={handleRemove} className={styles.danger}>
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
