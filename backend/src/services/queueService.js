const appointmentRepo = require('../repositories/appointmentRepository');
const { AppError } = require('../utils/error');
const socketConfig = require('../config/socket');

const getQueueForDoctor = async (doctorId, date) => {
  const appointments = await appointmentRepo.findByDoctor(doctorId, date);
  const currentServing = appointments.find((a) => a.status === 'in-progress');
  const waiting = appointments.filter((a) => a.status === 'waiting');
  const completed = appointments.filter((a) => a.status === 'completed');

  return {
    doctorId,
    date,
    currentServing: currentServing || null,
    currentQueueNumber: currentServing ? currentServing.queueNumber : null,
    waiting,
    completed,
    totalInQueue: waiting.length,
  };
};

const callNextPatient = async (doctorId, date) => {
  // Complete any in-progress appointment
  const inProgress = await appointmentRepo.getCurrentServing(doctorId, date);
  if (inProgress) {
    await appointmentRepo.updateStatus(inProgress.id, 'completed');
  }

  // Find the next waiting patient
  const queue = await appointmentRepo.findByDoctor(doctorId, date);
  const nextWaiting = queue.find((a) => a.status === 'waiting');

  if (!nextWaiting) {
    const io = socketConfig.getIO();
    io.to(`doctor:${doctorId}`).emit('queue:update', {
      doctorId,
      date,
      currentQueueNumber: null,
      currentServing: null,
      message: 'Queue is empty',
    });
    return { message: 'No more patients in queue' };
  }

  const updated = await appointmentRepo.updateStatus(nextWaiting.id, 'in-progress');

  const io = socketConfig.getIO();
  io.to(`doctor:${doctorId}`).emit('queue:update', {
    doctorId,
    date,
    currentQueueNumber: updated.queueNumber,
    currentServing: updated,
    message: `Now serving token #${updated.queueNumber}`,
  });

  return updated;
};

const completeCurrentAppointment = async (doctorId, date) => {
  const inProgress = await appointmentRepo.getCurrentServing(doctorId, date);
  if (!inProgress) throw new AppError('No appointment in progress', 400);

  const completed = await appointmentRepo.updateStatus(inProgress.id, 'completed');

  const io = socketConfig.getIO();
  io.to(`doctor:${doctorId}`).emit('queue:completed', {
    doctorId,
    date,
    completedQueueNumber: completed.queueNumber,
    message: `Token #${completed.queueNumber} appointment completed`,
  });

  return completed;
};

module.exports = { getQueueForDoctor, callNextPatient, completeCurrentAppointment };
