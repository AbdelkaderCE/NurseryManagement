const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../backend/.env') });

const User = require('../../backend/models/User');
const Employee = require('../../backend/models/Employee');

const quickSeed = async () => {
  try {
    console.log('🌱 Starting quick seed...');
    console.log('📊 Connecting to MongoDB:', process.env.MONGODB_URI);
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // 1. Create Admin User
    console.log('\n👤 Creating admin user...');
    const existingAdmin = await User.findOne({ email: 'admin@nursery.com' });
    if (existingAdmin) {
      console.log('ℹ️  Admin already exists');
    } else {
      // WARNING: The following credentials are for development/testing only. 
      // Do NOT use these passwords in production environments.
            await User.create({
              firstName: 'System',
              lastName: 'Admin',
              email: 'admin@nursery.com',
              password: 'Admin!23456_dev', // Stronger password for development
              role: 'admin',
              phone: '+1234567890',
              isActive: true
            });
      console.log('✅ Admin created: admin@nursery.com / admin123');
    }
    
    // 2. Create Employee User
    console.log('\n👨‍🏫 Creating employee user...');
    let existingEmployee = await User.findOne({ email: 'sarah.johnson@nursery.com' });
    if (!existingEmployee) {
      existingEmployee = await User.create({
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@nursery.com',
        // WARNING: Development password only
        password: 'Employee!23456_dev',
        role: 'employee',
        phone: '+1234567891',
        isActive: true
      });
      console.log('✅ Employee user created');
    } else {
      console.log('ℹ️  Employee user already exists');
    }
    
    // Check if Employee record exists
    const existingEmpRecord = await Employee.findOne({ user: existingEmployee._id });
    if (!existingEmpRecord) {
      await Employee.create({
        user: existingEmployee._id,
        employeeId: 'EMP001',
        position: 'teacher',
        department: 'toddlers',
        hireDate: new Date('2022-01-15'),
        salary: 45000,
        isActive: true
      });
      console.log('✅ Employee record created: sarah.johnson@nursery.com / employee123');
    } else {
      console.log('ℹ️  Employee record already exists');
    }
    
    // 3. Create Parent User
    console.log('\n👨‍👩‍👧 Creating parent user...');
    const existingParent = await User.findOne({ email: 'parent@nursery.com' });
    if (existingParent) {
      console.log('ℹ️  Parent already exists');
    } else {
      await User.create({
        firstName: 'John',
        lastName: 'Doe',
        email: 'parent@nursery.com',
        // WARNING: Development password only
        password: 'Parent!23456_dev',
        role: 'parent',
        phone: '+1234567892',
        isActive: true
      });
      console.log('✅ Parent created: parent@nursery.com / parent123');
    }
    
    console.log('\n🎉 Quick seed completed successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin:    admin@nursery.com / admin123');
    console.log('   Employee: sarah.johnson@nursery.com / employee123');
    console.log('   Parent:   parent@nursery.com / parent123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

quickSeed();
