const { Appointment, Doctor, Patient, Sequelize } = require('../models');
const { Op } = Sequelize;

const getNextQueueNumber = async (doctorId, date) => {
  const last = await Appointment.findOne({
    where: { doctorId, date, status: { [Op.ne]: 'cancelled' } },
    order: [['queueNumber', 'DESC']],
  });
  return last ? last.queueNumber + 1 : 1;
};

const create = (data) => Appointment.create(data);

const findById = (id) =>
  Appointment.findByPk(id, {
    include: [
      { model: Doctor, as: 'doctor' },
      { model: Patient, as: 'patient' },
    ],
  });

const findByDoctor = (doctorId, date) =>
  Appointment.findAll({
    where: { doctorId, date, status: { [Op.ne]: 'cancelled' } },
    include: [{ model: Patient, as: 'patient' }],
    order: [['queueNumber', 'ASC']],
  });

const getCurrentServing = (doctorId, date) =>
  Appointment.findOne({
    where: { doctorId, date, status: 'in-progress' },
    include: [{ model: Patient, as: 'patient' }],
  });

const updateStatus = async (id, status) => {
  await Appointment.update({ status }, { where: { id } });
  return findById(id);
};

module.exports = {
  getNextQueueNumber,
  create,
  findById,
  findByDoctor,
  getCurrentServing,
  updateStatus,
};
