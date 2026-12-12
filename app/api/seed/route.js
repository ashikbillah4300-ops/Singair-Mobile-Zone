import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { User } from '@/models/index.js';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await dbConnect();
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@singairmobilezone.com' });
    const hashedPassword = await bcrypt.hash('ashik@2008', 10);
    
    if (existingAdmin) {
      existingAdmin.password = hashedPassword;
      existingAdmin.name = 'ashik';
      await existingAdmin.save();
      return NextResponse.json(
        { 
          message: '✅ Admin credentials updated! Login: ashik or admin@singairmobilezone.com / pass: ashik@2008', 
          email: existingAdmin.email 
        },
        { status: 200 }
      );
    }
    
    // Create admin user
    const adminUser = await User.create({
      name: 'ashik',
      email: 'admin@singairmobilezone.com',
      password: hashedPassword,
      phone: '+8801234567890',
      role: 'admin',
      status: 'active',
      emailVerified: true,
    });
    
    return NextResponse.json(
      { 
        message: '✅ Admin created! Login: ashik or admin@singairmobilezone.com / pass: ashik@2008',
        email: adminUser.email
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: 'Seeding failed: ' + error.message },
      { status: 500 }
    );
  }
}
