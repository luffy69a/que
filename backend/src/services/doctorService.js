const doctorRepo = require('../repositories/doctorRepository');
const { AppError } = require('../utils/error');

const getAllDoctors = () => doctorRepo.findAll();

const getDoctorById = async (id) => {
  const doctor = await doctorRepo.findById(id);
  if (!doctor) throw new AppError('Doctor not found', 404);
  return doctor;
};

module.exports = { getAllDoctors, getDoctorById };
