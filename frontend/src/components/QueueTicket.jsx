export default function QueueTicket({ appointment }) {
  if (!appointment) return null;

  const { queueNumber, status, doctor, patient, date } = appointment;

  const statusColors = {
    waiting: { bg: '#fff8e1', color: '#f9a825', label: 'Waiting' },
    'in-progress': { bg: '#e3f2fd', color: '#1565c0', label: 'You are Next!' },
    completed: { bg: '#e8f5e9', color: '#2e7d32', label: 'Completed' },
    cancelled: { bg: '#fce4ec', color: '#b71c1c', label: 'Cancelled' },
  };
  const s = statusColors[status] || statusColors.waiting;

  return (
    <div style={styles.ticket}>
      <div style={styles.header}>
        <span style={styles.headerText}>Your Queue Ticket</span>
      </div>
      <div style={styles.body}>
        <div style={{ ...styles.queueBadge, background: s.bg, color: s.color }}>
          <span style={styles.tokenLabel}>Token No.</span>
          <span style={styles.tokenNumber}>{queueNumber}</span>
        </div>
        <div style={styles.details}>
          <div style={styles.row}>
            <span style={styles.label}>Doctor</span>
            <span style={styles.value}>{doctor?.name}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Specialization</span>
            <span style={styles.value}>{doctor?.specialization}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Patient</span>
            <span style={styles.value}>{patient?.name}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Date</span>
            <span style={styles.value}>{date}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Status</span>
            <span style={{ ...styles.value, color: s.color, fontWeight: 700 }}>{s.label}</span>
          </div>
        </div>
      </div>
      <div style={styles.footer}>Keep this ticket. Show token number at the counter.</div>
    </div>
  );
}

const styles = {
  ticket: {
    maxWidth: '420px',
    margin: '0 auto',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
    fontFamily: 'sans-serif',
  },
  header: {
    background: '#1a73e8',
    padding: '1rem 1.5rem',
  },
  headerText: { color: '#fff', fontWeight: 700, fontSize: '1rem' },
  body: { background: '#fff', padding: '1.5rem' },
  queueBadge: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1rem',
    borderRadius: '12px',
    marginBottom: '1.5rem',
  },
  tokenLabel: { fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', opacity: 0.8 },
  tokenNumber: { fontSize: '3.5rem', fontWeight: 900, lineHeight: 1.1 },
  details: {},
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    borderBottom: '1px solid #f1f3f4',
  },
  label: { fontSize: '0.85rem', color: '#5f6368' },
  value: { fontSize: '0.85rem', fontWeight: 600, color: '#202124' },
  footer: {
    background: '#f8f9fa',
    padding: '0.8rem 1.5rem',
    fontSize: '0.78rem',
    color: '#5f6368',
    textAlign: 'center',
  },
};
