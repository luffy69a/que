const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Appointment = sequelize.define('Appointment', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    doctorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    patientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    queueNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    // waiting | in-progress | completed | cancelled
    status: {
      type: DataTypes.STRING,
      defaultValue: 'waiting',
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  });

  Appointment.associate = (models) => {
    Appointment.belongsTo(models.Doctor, { foreignKey: 'doctorId', as: 'doctor' });
    Appointment.belongsTo(models.Patient, { foreignKey: 'patientId', as: 'patient' });
  };

  return Appointment;
};
