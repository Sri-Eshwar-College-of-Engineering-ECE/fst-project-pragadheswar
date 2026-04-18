const mongoose = require('mongoose');
const Category = require('./models/Category');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/ucsms')
  .then(async () => {
    console.log('Connected to DB');

    // Clear existing data
    await Category.deleteMany({});
    await User.deleteMany({});

    // Seed categories
    const categories = await Category.insertMany([
      { name: 'Complaint', description: 'General complaints' },
      { name: 'License Renewal', description: 'Renewal applications' },
      { name: 'Payment Receipt', description: 'Payment related' },
      { name: 'Grievance', description: 'Formal grievances' }
    ]);

    // Seed users
    const admin = new User({
      name: 'Admin User',
      email: 'admin@ucsms.com',
      password: 'admin123',
      role: 'admin'
    });
    await admin.save();

    const staff = new User({
      name: 'Staff User',
      email: 'staff@ucsms.com',
      password: 'staff123',
      role: 'staff'
    });
    await staff.save();

    const citizen = new User({
      name: 'Citizen User',
      email: 'citizen@ucsms.com',
      password: 'citizen123',
      role: 'citizen'
    });
    await citizen.save();

    console.log('Sample data seeded! Use these credentials:');
    console.log('Admin: admin@ucsms.com / admin123');
    console.log('Staff: staff@ucsms.com / staff123');
    console.log('Citizen: citizen@ucsms.com / citizen123');
    
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });

