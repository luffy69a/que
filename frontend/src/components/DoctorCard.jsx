import { useNavigate } from 'react-router-dom';

export default function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  return (
    <div style={styles.card}>
      <div style={styles.avatar}>{doctor.name[4]}</div>
      <div style={styles.info}>
        <h3 style={styles.name}>{doctor.name}</h3>
        <p style={styles.spec}>{doctor.specialization}</p>
        <span style={styles.badge}>Available</span>
      </div>
      <button style={styles.btn} onClick={() => navigate(`/book?doctorId=${doctor.id}`)}>
        Book Now
      </button>
    </div>
  );
}

const styles = {
  card: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    background: '#fff',
    borderRadius: '12px',
    padding: '1.2rem 1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    marginBottom: '1rem',
  },
  avatar: {
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    background: '#1a73e8',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.4rem',
    fontWeight: 700,
    flexShrink: 0,
  },
  info: { flex: 1 },
  name: { margin: 0, fontSize: '1rem', fontWeight: 700, color: '#202124' },
  spec: { margin: '2px 0 6px', fontSize: '0.85rem', color: '#5f6368' },
  badge: {
    background: '#e6f4ea',
    color: '#137333',
    fontSize: '0.75rem',
    padding: '2px 8px',
    borderRadius: '12px',
    fontWeight: 600,
  },
  btn: {
    padding: '8px 20px',
    background: '#1a73e8',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.9rem',
  },
};
