import { useEffect, useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import { getDoctors } from '../services/api';

export default function Home() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDoctors()
      .then(setDoctors)
      .catch(() => setError('Failed to load doctors'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Hospital Queue Management</h1>
        <p style={styles.heroSub}>
          Book your appointment and track your queue number in real time.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Available Doctors</h2>
        {loading && <p style={styles.hint}>Loading doctors...</p>}
        {error && <p style={styles.error}>{error}</p>}
        {!loading && doctors.length === 0 && (
          <p style={styles.hint}>No doctors available at the moment.</p>
        )}
        {doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: '720px', margin: '0 auto', padding: '1.5rem' },
  hero: {
    background: 'linear-gradient(135deg, #1a73e8, #0d47a1)',
    borderRadius: '16px',
    padding: '2.5rem 2rem',
    color: '#fff',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  heroTitle: { margin: 0, fontSize: '1.8rem', fontWeight: 800 },
  heroSub: { margin: '0.6rem 0 0', opacity: 0.9, fontSize: '1rem' },
  section: {},
  sectionTitle: { fontSize: '1.1rem', color: '#202124', marginBottom: '1rem' },
  hint: { color: '#5f6368', fontStyle: 'italic' },
  error: { color: '#c62828' },
};
