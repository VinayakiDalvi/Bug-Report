import { useState } from 'react';
import { SEVERITY_LEVELS } from '../../utils/constants.js';
import styles from './BugForm.module.css';

export default function BugForm({ initialValues = {}, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState({
    title: initialValues.title || '',
    description: initialValues.description || '',
    severity: initialValues.severity || '',
    affectedComponent: initialValues.affectedComponent || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.group}>
        <label>Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.group}>
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
        />
      </div>

      <div className={styles.group}>
        <label>Severity</label>
        <select
          name="severity"
          value={formData.severity}
          onChange={handleChange}
        >
          <option value="">Select severity</option>
          {SEVERITY_LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label>Affected Component</label>
        <input
          type="text"
          name="affectedComponent"
          value={formData.affectedComponent}
          onChange={handleChange}
        />
      </div>

      <div className={styles.actions}>
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} className={styles.cancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
