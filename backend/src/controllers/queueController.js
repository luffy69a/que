const queueService = require('../services/queueService');

const getQueue = async (req, res, next) => {
  try {
    const { doctorId } = req.params;
    const date = req.query.date || new Date().toISOString().split('T')[0];
    const queue = await queueService.getQueueForDoctor(doctorId, date);
    res.json({ success: true, data: queue });
  } catch (err) {
    next(err);
  }
};

const callNext = async (req, res, next) => {
  try {
    const { doctorId } = req.params;
    const date = req.body.date || new Date().toISOString().split('T')[0];
    const result = await queueService.callNextPatient(doctorId, date);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

const completeAppointment = async (req, res, next) => {
  try {
    const { doctorId } = req.params;
    const date = req.body.date || new Date().toISOString().split('T')[0];
    const result = await queueService.completeCurrentAppointment(doctorId, date);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

module.exports = { getQueue, callNext, completeAppointment };
