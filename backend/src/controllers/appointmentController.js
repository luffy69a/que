const { validationResult } = require('express-validator');
const appointmentService = require('../services/appointmentService');
const { AppError } = require('../utils/error');

const book = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw new AppError(errors.array()[0].msg, 400);

    const { doctorId, patientName, patientPhone, date } = req.body;
    const appointment = await appointmentService.bookAppointment({
      doctorId,
      patientName,
      patientPhone,
      date,
    });

    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const appointment = await appointmentService.getAppointmentById(req.params.id);
    res.json({ success: true, data: appointment });
  } catch (err) {
    next(err);
  }
};

module.exports = { book, getById };
