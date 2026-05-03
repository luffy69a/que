const router = require('express').Router();
const doctorController = require('../../controllers/doctorController');

router.get('/', doctorController.getAll);
router.get('/:id', doctorController.getById);

module.exports = router;
