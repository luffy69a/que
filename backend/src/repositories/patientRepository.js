const { Patient } = require('../models');

const findOrCreate = async ({ name, phone }) => {
  const [patient] = await Patient.findOrCreate({
    where: { phone },
    defaults: { name, phone },
  });
  return patient;
};

const findById = (id) => Patient.findByPk(id);

module.exports = { findOrCreate, findById };
