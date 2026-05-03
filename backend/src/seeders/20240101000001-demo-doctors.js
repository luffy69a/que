'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Doctors', [
      {
        name: 'Dr. Arjun Mehta',
        specialization: 'General Physician',
        available: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Priya Sharma',
        specialization: 'Cardiologist',
        available: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Rahul Gupta',
        specialization: 'Dermatologist',
        available: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Sneha Patel',
        specialization: 'Pediatrician',
        available: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Dr. Vikram Singh',
        specialization: 'Orthopedic',
        available: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Doctors', null, {});
  },
};
