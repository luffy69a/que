import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/book', label: 'Book Appointment' },
    { to: '/doctor-panel', label: 'Doctor Panel' },
  ];

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>🏥 QueueCare</span>
      <div style={styles.links}>
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            style={{ ...styles.link, ...(pathname === to ? styles.active : {}) }}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    height: '60px',
    background: '#1a73e8',
    color: '#fff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
  },
  brand: { fontSize: '1.3rem', fontWeight: 700, letterSpacing: '0.5px' },
  links: { display: 'flex', gap: '1.5rem' },
  link: { color: '#fff', textDecoration: 'none', fontSize: '0.95rem', opacity: 0.85 },
  active: { opacity: 1, fontWeight: 700, borderBottom: '2px solid #fff', paddingBottom: '2px' },
};
