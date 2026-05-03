const router = require('express').Router();

router.use('/doctors', require('./v1/doctors'));
router.use('/appointments', require('./v1/appointments'));
router.use('/queue', require('./v1/queue'));

module.exports = router;
