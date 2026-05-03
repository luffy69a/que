const router = require('express').Router();
const appointmentController = require('../../controllers/appointmentController');
const { bookAppointmentRules } = require('../../middlewares/validate');

router.post('/', bookAppointmentRules, appointmentController.book);
router.get('/:id', appointmentController.getById);

module.exports = router;
