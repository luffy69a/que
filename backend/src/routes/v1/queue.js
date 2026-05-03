const router = require('express').Router();
const queueController = require('../../controllers/queueController');

// GET /api/v1/queue/:doctorId?date=YYYY-MM-DD
router.get('/:doctorId', queueController.getQueue);

// POST /api/v1/queue/:doctorId/call-next
router.post('/:doctorId/call-next', queueController.callNext);

// POST /api/v1/queue/:doctorId/complete
router.post('/:doctorId/complete', queueController.completeAppointment);

module.exports = router;
