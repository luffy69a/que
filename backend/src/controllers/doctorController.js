const doctorService = require('../services/doctorService');

const getAll = async (req, res, next) => {
  try {
    const doctors = await doctorService.getAllDoctors();
    res.json({ success: true, data: doctors });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const doctor = await doctorService.getDoctorById(req.params.id);
    res.json({ success: true, data: doctor });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById };
