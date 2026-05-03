const { Doctor } = require('../models');

const findAll = () => Doctor.findAll({ where: { available: true } });

const findById = (id) => Doctor.findByPk(id);

const create = (data) => Doctor.create(data);

module.exports = { findAll, findById, create };
