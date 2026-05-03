import { useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { getQueue } from '../services/api';

export default function LiveQueue({ doctorId, date, myQueueNumber }) {
  const socket = useSocket();
  const [queueData, setQueueData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchQueue = async () => {
    try {
      const data = await getQueue(doctorId, date);
      setQueueData(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!doctorId) return;
    fetchQueue();

    // Join this doctor's room for live updates
    socket.emit('join:doctor', doctorId);

    socket.on('queue:update', (data) => {
      if (String(data.doctorId) === String(doctorId)) fetchQueue();
    });
    socket.on('queue:new-booking', (data) => {
      if (String(data.appointment?.doctorId) === String(doctorId)) fetchQueue();
    });
    socket.on('queue:completed', (data) => {
      if (String(data.doctorId) === String(doctorId)) fetchQueue();
    });

    return () => {
      socket.off('queue:update');
      socket.off('queue:new-booking');
      socket.off('queue:completed');
    };
  }, [doctorId, date]);

  if (loading) return <p style={styles.loading}>Loading queue...</p>;
  if (!queueData) return null;

  const { currentQueueNumber, waiting, totalInQueue } = queueData;
  const myPosition = waiting.findIndex((a) => a.queueNumber === myQueueNumber) + 1;

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Live Queue Status</h3>

      <div style={styles.currentBox}>
        <span style={styles.nowLabel}>Now Serving</span>
        <span style={styles.nowNumber}>{currentQueueNumber ?? '—'}</span>
      </div>

      <div style={styles.stats}>
        <div style={styles.stat}>
          <span style={styles.statNum}>{totalInQueue}</span>
          <span style={styles.statLabel}>Waiting</span>
        </div>
        {myQueueNumber && (
          <div style={{ ...styles.stat, background: '#e3f2fd' }}>
            <span style={{ ...styles.statNum, color: '#1565c0' }}>{myQueueNumber}</span>
            <span style={styles.statLabel}>Your Token</span>
          </div>
        )}
        {myQueueNumber && myPosition > 0 && (
          <div style={styles.stat}>
            <span style={styles.statNum}>{myPosition}</span>
            <span style={styles.statLabel}>Your Position</span>
          </div>
        )}
      </div>

      {waiting.length > 0 && (
        <div style={styles.waitList}>
          <p style={styles.waitTitle}>Waiting List</p>
          {waiting.map((a) => (
            <div
              key={a.id}
              style={{
                ...styles.waitItem,
                background: a.queueNumber === myQueueNumber ? '#e3f2fd' : '#f8f9fa',
                fontWeight: a.queueNumber === myQueueNumber ? 700 : 400,
              }}
            >
              <span>#{a.queueNumber}</span>
              <span>{a.patient?.name}</span>
              {a.queueNumber === myQueueNumber && (
                <span style={{ color: '#1565c0', fontSize: '0.78rem' }}>← You</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    background: '#fff',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    marginTop: '1.5rem',
  },
  title: { margin: '0 0 1rem', fontSize: '1rem', color: '#202124' },
  loading: { color: '#5f6368', fontStyle: 'italic' },
  currentBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: '#1a73e8',
    borderRadius: '12px',
    padding: '1.2rem',
    marginBottom: '1rem',
    color: '#fff',
  },
  nowLabel: { fontSize: '0.8rem', textTransform: 'uppercase', opacity: 0.85, fontWeight: 600 },
  nowNumber: { fontSize: '3rem', fontWeight: 900, lineHeight: 1.1 },
  stats: { display: 'flex', gap: '0.75rem', marginBottom: '1rem' },
  stat: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: '#f8f9fa',
    borderRadius: '10px',
    padding: '0.8rem',
  },
  statNum: { fontSize: '1.5rem', fontWeight: 800, color: '#202124' },
  statLabel: { fontSize: '0.75rem', color: '#5f6368', marginTop: '2px' },
  waitList: { borderTop: '1px solid #e8eaed', paddingTop: '1rem' },
  waitTitle: { margin: '0 0 0.6rem', fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 },
  waitItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '6px 10px',
    borderRadius: '8px',
    marginBottom: '4px',
    fontSize: '0.9rem',
  },
};
