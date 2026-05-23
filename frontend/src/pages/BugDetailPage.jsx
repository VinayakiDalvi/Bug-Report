import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import * as bugService from '../services/bugService.js';
import * as bugReportService from '../services/bugReportService.js';
import { ROLES } from '../utils/constants.js';
import Navbar from '../components/common/Navbar.jsx';
import Badge from '../components/common/Badge.jsx';
import BugForm from '../components/bugs/BugForm.jsx';
import Loading from '../components/common/Loading.jsx';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import formatDate from '../utils/formatDate.js';
import styles from './BugDetailPage.module.css';

export default function BugDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBug();
  }, [id]);

  const fetchBug = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await bugService.getBugById(id);
      setBug(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch bug');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (formData) => {
    setSubmitting(true);
    try {
      await bugService.updateBug(id, formData);
      await fetchBug();
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Update failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseBug = async () => {
    if (window.confirm('Are you sure you want to close this bug?')) {
      setSubmitting(true);
      try {
        await bugService.updateBugStatus(id, 'CLOSED');
        await fetchBug();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to close bug');
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleDeleteBug = async () => {
    if (window.confirm('Are you sure you want to delete this bug?')) {
      setSubmitting(true);
      try {
        await bugService.deleteBug(id);
        navigate('/dashboard');
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete bug');
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleAddToReport = async () => {
    setSubmitting(true);
    try {
      await bugReportService.addToMyReport({ bugId: id });
      await fetchBug();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add to report');
    } finally {
      setSubmitting(false);
    }
  };

  const isReporter = user?.id === bug?.reportedBy;
  const isInMyReport = bug?.reports?.some((r) => r.userId === user?.id);
  const canEdit =
    (user?.role === ROLES.TESTER && isReporter) || user?.role === ROLES.ADMIN;
  const canClose = canEdit && bug?.status !== 'CLOSED';
  const canDelete =
    user?.role === ROLES.ADMIN || (user?.role === ROLES.TESTER && isReporter);
  const canAddToReport =
    user?.role === ROLES.DEVELOPER && !isInMyReport;

  if (loading) return <><Navbar /><Loading /></>;
  if (error) return <><Navbar /><ErrorMessage message={error} /></>;
  if (!bug) return <><Navbar /><p>Bug not found</p></>;

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <button onClick={() => navigate('/dashboard')} className={styles.backBtn}>
          ← Back to Dashboard
        </button>

        <div className={styles.card}>
          <div className={styles.header}>
            <h1>{bug.title}</h1>
            <div className={styles.badges}>
              <Badge type="severity" value={bug.severity} />
              <Badge type="status" value={bug.status} />
            </div>
          </div>

          {!editing && (
            <>
              <p className={styles.detail}>
                <strong>Component:</strong> {bug.affectedComponent || 'N/A'}
              </p>
              <p className={styles.detail}>
                <strong>Description:</strong> {bug.description || 'N/A'}
              </p>
              <p className={styles.detail}>
                <strong>Reported by:</strong> {bug.reporter?.name || 'Unknown'} on{' '}
                {formatDate(bug.createdAt)}
              </p>

              {bug.reports && bug.reports.length > 0 && (
                <div className={styles.reports}>
                  <h3>Assigned Developers</h3>
                  <ul>
                    {bug.reports.map((report) => (
                      <li key={report.id}>
                        {report.userId} - <Badge type="status" value={report.status} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={styles.actions}>
                {canEdit && (
                  <button onClick={() => setEditing(true)} className={styles.primary}>
                    Edit Bug
                  </button>
                )}
                {canClose && (
                  <button onClick={handleCloseBug} className={styles.danger}>
                    Close Bug
                  </button>
                )}
                {canAddToReport && (
                  <button
                    onClick={handleAddToReport}
                    disabled={submitting || isInMyReport}
                    className={styles.primary}
                  >
                    {isInMyReport ? 'Already in your report' : 'Add to My Report'}
                  </button>
                )}
                {canDelete && (
                  <button onClick={handleDeleteBug} className={styles.danger}>
                    Delete Bug
                  </button>
                )}
              </div>
            </>
          )}

          {editing && (
            <BugForm
              initialValues={bug}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(false)}
              isLoading={submitting}
            />
          )}
        </div>
      </div>
    </>
  );
}
