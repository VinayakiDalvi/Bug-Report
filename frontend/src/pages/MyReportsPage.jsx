import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import * as bugService from '../services/bugService.js';
import * as bugReportService from '../services/bugReportService.js';
import Navbar from '../components/common/Navbar.jsx';
import BugReportCard from '../components/bugReports/BugReportCard.jsx';
import Loading from '../components/common/Loading.jsx';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import styles from './MyReportsPage.module.css';

export default function MyReportsPage() {
  const { user } = useContext(AuthContext);
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyReports();
  }, []);

  const fetchMyReports = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await bugService.getAllBugs({ page: 1, limit: 100 });
      const allBugs = response.data.data.bugs;
      const myBugs = allBugs.filter((bug) =>
        bug.reports.some((report) => report.userId === user?.id)
      );
      setBugs(myBugs);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (reportId, data) => {
    try {
      await bugReportService.updateMyReport(reportId, data);
      await fetchMyReports();
    } catch (err) {
      setError(err.response?.data?.error || 'Update failed');
    }
  };

  const handleRemove = async (reportId) => {
    try {
      await bugReportService.removeFromMyReport(reportId);
      await fetchMyReports();
    } catch (err) {
      setError(err.response?.data?.error || 'Remove failed');
    }
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1>My Bug Reports</h1>
        <ErrorMessage message={error} />

        {loading ? (
          <Loading />
        ) : bugs.length === 0 ? (
          <p className={styles.empty}>No bugs in your report yet</p>
        ) : (
          <div className={styles.list}>
            {bugs.map((bug) => {
              const report = bug.reports.find((r) => r.userId === user?.id);
              return (
                <BugReportCard
                  key={report.id}
                  bug={bug}
                  report={report}
                  onUpdate={handleUpdate}
                  onRemove={handleRemove}
                />
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
