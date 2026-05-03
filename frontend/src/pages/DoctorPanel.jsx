import { useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { getDoctors, getQueue, callNext, completeAppointment } from '../services/api';

export default function DoctorPanel() {
  const socket = useSocket();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [queueData, setQueueData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

  const fetchQueue = async (doctorId, d) => {
    try {
      setLoading(true);
      const data = await getQueue(doctorId || selectedDoctor?.id, d || date);
      setQueueData(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!selectedDoctor) return;
    fetchQueue(selectedDoctor.id, date);

    socket.emit('join:doctor', selectedDoctor.id);
    socket.on('queue:update', () => fetchQueue(selectedDoctor.id, date));
    socket.on('queue:new-booking', () => fetchQueue(selectedDoctor.id, date));
    socket.on('queue:completed', () => fetchQueue(selectedDoctor.id, date));

    return () => {
      socket.off('queue:update');
      socket.off('queue:new-booking');
      socket.off('queue:completed');
    };
  }, [selectedDoctor, date]);

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setQueueData(null);
    setActionMsg('');
  };

  const handleCallNext = async () => {
    setActionMsg('');
    const result = await callNext(selectedDoctor.id, date);
    if (result?.message) {
      setActionMsg(result.message);
    }
    fetchQueue(selectedDoctor.id, date);
  };

  const handleComplete = async () => {
    setActionMsg('');
    try {
      const result = await completeAppointment(selectedDoctor.id, date);
      setActionMsg(`Token #${result.queueNumber} marked as completed`);
    } catch (err) {
      setActionMsg(err.response?.data?.message || 'Error completing appointment');
    }
    fetchQueue(selectedDoctor.id, date);
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Doctor Panel</h2>

      <div style={styles.topBar}>
        <select
          value={selectedDoctor?.id || ''}
          onChange={(e) => {
            const doc = doctors.find((d) => String(d.id) === e.target.value);
            if (doc) handleSelectDoctor(doc);
          }}
          style={styles.select}
        >
          <option value="">-- Select Doctor --</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.dateInput}
        />
      </div>

      {selectedDoctor && queueData && (
        <>
          <div style={styles.currentCard}>
            <div>
              <p style={styles.cardLabel}>Currently Serving</p>
              <span style={styles.bigToken}>
                {queueData.currentQueueNumber ?? '—'}
              </span>
              {queueData.currentServing && (
                <p style={styles.patientName}>
                  {queueData.currentServing.patient?.name}
                </p>
              )}
            </div>
            <div style={styles.cardActions}>
              <button style={styles.btnGreen} onClick={handleCallNext}>
                Call Next
              </button>
              <button
                style={styles.btnBlue}
                onClick={handleComplete}
                disabled={!queueData.currentQueueNumber}
              >
                Mark Done
              </button>
            </div>
          </div>

          {actionMsg && <div style={styles.msg}>{actionMsg}</div>}

          <div style={styles.section}>
            <h3 style={styles.subTitle}>
              Waiting ({queueData.totalInQueue})
            </h3>
            {queueData.waiting.length === 0 && (
              <p style={styles.empty}>No patients waiting</p>
            )}
            {queueData.waiting.map((a) => (
              <div key={a.id} style={styles.row}>
                <span style={styles.tokenBadge}>#{a.queueNumber}</span>
                <span style={styles.rowName}>{a.patient?.name}</span>
                <span style={styles.rowPhone}>{a.patient?.phone}</span>
              </div>
            ))}
          </div>

          <div style={styles.section}>
            <h3 style={styles.subTitle}>
              Completed ({queueData.completed.length})
            </h3>
            {queueData.completed.length === 0 && (
              <p style={styles.empty}>No completed appointments yet</p>
            )}
            {queueData.completed.map((a) => (
              <div key={a.id} style={{ ...styles.row, opacity: 0.6 }}>
                <span style={{ ...styles.tokenBadge, background: '#e8f5e9', color: '#2e7d32' }}>
                  #{a.queueNumber}
                </span>
                <span style={styles.rowName}>{a.patient?.name}</span>
                <span style={{ ...styles.rowPhone, color: '#2e7d32' }}>Done</span>
              </div>
            ))}
          </div>
        </>
      )}

      {!selectedDoctor && (
        <p style={styles.hint}>Select a doctor to manage their queue.</p>
      )}
      {loading && <p style={styles.hint}>Loading...</p>}
    </div>
  );
}

const styles = {
  page: { maxWidth: '720px', margin: '0 auto', padding: '1.5rem' },
  title: { fontSize: '1.3rem', color: '#202124', marginBottom: '1rem' },
  topBar: { display: 'flex', gap: '1rem', marginBottom: '1.5rem' },
  select: {
    flex: 2,
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #dadce0',
    fontSize: '0.95rem',
  },
  dateInput: {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #dadce0',
    fontSize: '0.95rem',
  },
  currentCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#1a73e8',
    color: '#fff',
    borderRadius: '14px',
    padding: '1.5rem',
    marginBottom: '1rem',
  },
  cardLabel: { margin: 0, fontSize: '0.8rem', opacity: 0.8, textTransform: 'uppercase' },
  bigToken: { fontSize: '3.5rem', fontWeight: 900, lineHeight: 1 },
  patientName: { margin: '4px 0 0', fontSize: '0.95rem', opacity: 0.9 },
  cardActions: { display: 'flex', flexDirection: 'column', gap: '0.6rem' },
  btnGreen: {
    padding: '10px 20px',
    background: '#43a047',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: '0.95rem',
  },
  btnBlue: {
    padding: '10px 20px',
    background: 'rgba(255,255,255,0.2)',
    color: '#fff',
    border: '2px solid rgba(255,255,255,0.5)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: '0.95rem',
  },
  msg: {
    background: '#e8f5e9',
    color: '#2e7d32',
    padding: '10px 16px',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontSize: '0.9rem',
  },
  section: {
    background: '#fff',
    borderRadius: '12px',
    padding: '1.2rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    marginBottom: '1rem',
  },
  subTitle: { fontSize: '0.95rem', color: '#202124', margin: '0 0 0.8rem' },
  empty: { color: '#9aa0a6', fontSize: '0.85rem', fontStyle: 'italic', margin: 0 },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '8px 0',
    borderBottom: '1px solid #f1f3f4',
    fontSize: '0.9rem',
  },
  tokenBadge: {
    background: '#e8f0fe',
    color: '#1a73e8',
    fontWeight: 700,
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '0.85rem',
  },
  rowName: { flex: 1, fontWeight: 600 },
  rowPhone: { color: '#5f6368', fontSize: '0.85rem' },
  hint: { color: '#5f6368', fontStyle: 'italic', marginTop: '2rem', textAlign: 'center' },
};
