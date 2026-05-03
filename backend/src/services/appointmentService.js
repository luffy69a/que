const appointmentRepo = require('../repositories/appointmentRepository');
const patientRepo = require('../repositories/patientRepository');
const doctorRepo = require('../repositories/doctorRepository');
const { AppError } = require('../utils/error');
const socketConfig = require('../config/socket');

const bookAppointment = async ({ doctorId, patientName, patientPhone, date }) => {
  const doctor = await doctorRepo.findById(doctorId);
  if (!doctor) throw new AppError('Doctor not found', 404);
  if (!doctor.available) throw new AppError('Doctor is not available', 400);

  const patient = await patientRepo.findOrCreate({ name: patientName, phone: patientPhone });
  const queueNumber = await appointmentRepo.getNextQueueNumber(doctorId, date);

  const appointment = await appointmentRepo.create({
    doctorId,
    patientId: patient.id,
    queueNumber,
    date,
    status: 'waiting',
  });

  const full = await appointmentRepo.findById(appointment.id);

  // Notify all clients watching this doctor's queue
  const io = socketConfig.getIO();
  io.to(`doctor:${doctorId}`).emit('queue:new-booking', {
    appointment: full,
    queueNumber,
  });

  return full;
};

const getAppointmentById = async (id) => {
  const appointment = await appointmentRepo.findById(id);
  if (!appointment) throw new AppError('Appointment not found', 404);
  return appointment;
};

module.exports = { bookAppointment, getAppointmentById };
