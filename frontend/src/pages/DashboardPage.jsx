import { useEffect, useState, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import * as bugService from '../services/bugService.js';
import { ROLES } from '../utils/constants.js';
import Navbar from '../components/common/Navbar.jsx';
import BugCard from '../components/bugs/BugCard.jsx';
import Loading from '../components/common/Loading.jsx';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const { user } = useContext(AuthContext);
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = parseInt(searchParams.get('page')) || 1;
  const currentSeverity = searchParams.get('severity') || '';

  useEffect(() => {
    fetchBugs();
  }, [currentPage, currentSeverity]);

  const fetchBugs = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await bugService.getAllBugs({
        page: currentPage,
        limit: 10,
        severity: currentSeverity,
      });
      setBugs(response.data.data.bugs);
      setPagination(response.data.data.pagination);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch bugs');
    } finally {
      setLoading(false);
    }
  };

  const handleSeverityChange = (e) => {
    const severity = e.target.value;
    setSearchParams({ severity, page: '1' });
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setSearchParams({ page: String(currentPage - 1), severity: currentSeverity });
    }
  };

  const handleNext = () => {
    if (currentPage < pagination.pages) {
      setSearchParams({ page: String(currentPage + 1), severity: currentSeverity });
    }
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>BugPilot Dashboard</h1>
          {user?.role === ROLES.TESTER && (
            <button onClick={() => window.location.href = '/bugs/new'} className={styles.newBugBtn}>
              Report New Bug
            </button>
          )}
        </div>

        <div className={styles.filterBar}>
          <select value={currentSeverity} onChange={handleSeverityChange}>
            <option value="">All Severity Levels</option>
            <option value="CRITICAL">CRITICAL</option>
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>
        </div>

        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : bugs.length === 0 ? (
          <p className={styles.empty}>No bugs found</p>
        ) : (
          <>
            <div className={styles.bugList}>
              {bugs.map((bug) => (
                <BugCard key={bug.id} bug={bug} />
              ))}
            </div>
            <div className={styles.pagination}>
              <button onClick={handlePrevious} disabled={currentPage === 1}>
                Previous
              </button>
              <span>Page {pagination.page} of {pagination.pages}</span>
              <button onClick={handleNext} disabled={currentPage >= pagination.pages}>
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
