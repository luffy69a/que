const { body } = require('express-validator');

const bookAppointmentRules = [
  body('doctorId').isInt({ min: 1 }).withMessage('Valid doctor ID is required'),
  body('patientName').trim().notEmpty().withMessage('Patient name is required'),
  body('patientPhone')
    .trim()
    .notEmpty()
    .withMessage('Patient phone is required')
    .isMobilePhone()
    .withMessage('Valid phone number is required'),
  body('date').isDate().withMessage('Valid date is required (YYYY-MM-DD)'),
];

module.exports = { bookAppointmentRules };
