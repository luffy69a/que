import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getDoctors, bookAppointment, getAppointment } from '../services/api';
import QueueTicket from '../components/QueueTicket';
import LiveQueue from '../components/LiveQueue';

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const preselectedDoctorId = searchParams.get('doctorId');

  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    doctorId: preselectedDoctorId || '',
    patientName: '',
    patientPhone: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [booked, setBooked] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const appointment = await bookAppointment({
        ...form,
        doctorId: Number(form.doctorId),
      });
      setBooked(appointment);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (booked) {
    return (
      <div style={styles.page}>
        <h2 style={styles.successTitle}>Booking Confirmed!</h2>
        <QueueTicket appointment={booked} />
        <LiveQueue
          doctorId={booked.doctorId}
          date={booked.date}
          myQueueNumber={booked.queueNumber}
        />
        <button
          style={styles.newBtn}
          onClick={() => {
            setBooked(null);
            setForm({
              doctorId: '',
              patientName: '',
              patientPhone: '',
              date: new Date().toISOString().split('T')[0],
            });
          }}
        >
          Book Another
        </button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Book Appointment</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Select Doctor</label>
        <select
          name="doctorId"
          value={form.doctorId}
          onChange={handleChange}
          required
          style={styles.input}
        >
          <option value="">-- Choose a doctor --</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} — {d.specialization}
            </option>
          ))}
        </select>

        <label style={styles.label}>Your Name</label>
        <input
          name="patientName"
          value={form.patientName}
          onChange={handleChange}
          placeholder="Full name"
          required
          style={styles.input}
        />

        <label style={styles.label}>Phone Number</label>
        <input
          name="patientPhone"
          value={form.patientPhone}
          onChange={handleChange}
          placeholder="+91XXXXXXXXXX"
          required
          style={styles.input}
        />

        <label style={styles.label}>Appointment Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          required
          style={styles.input}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" disabled={loading} style={styles.btn}>
          {loading ? 'Booking...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  page: { maxWidth: '480px', margin: '0 auto', padding: '1.5rem' },
  title: { fontSize: '1.3rem', color: '#202124', marginBottom: '1.5rem' },
  successTitle: {
    fontSize: '1.3rem',
    color: '#2e7d32',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  form: {
    background: '#fff',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  label: { fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 },
  input: {
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #dadce0',
    fontSize: '0.95rem',
    outline: 'none',
    marginBottom: '0.6rem',
    width: '100%',
    boxSizing: 'border-box',
  },
  btn: {
    padding: '12px',
    background: '#1a73e8',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 700,
    fontSize: '1rem',
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  error: { color: '#c62828', fontSize: '0.85rem' },
  newBtn: {
    display: 'block',
    margin: '1.5rem auto 0',
    padding: '10px 24px',
    background: '#1a73e8',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
  },
};
