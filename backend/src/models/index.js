const { Sequelize } = require('sequelize');
const dbConfig = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

const sequelize = new Sequelize(config);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Doctor = require('./Doctor')(sequelize);
db.Patient = require('./Patient')(sequelize);
db.Appointment = require('./Appointment')(sequelize);

Object.values(db).forEach((model) => {
  if (model.associate) model.associate(db);
});

module.exports = db;
