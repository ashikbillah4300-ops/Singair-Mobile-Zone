import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export const dynamic = 'force-dynamic';

function verifyAdmin() {
  const cookieStore = cookies();
  const adminToken = cookieStore.get('adminToken')?.value;
  if (!adminToken) return false;
  try {
    const secret = process.env.JWT_SECRET || 'singair_mobile_zone_jwt_secret_2026';
    const decoded = jwt.verify(adminToken, secret);
    return decoded?.role === 'admin';
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    if (!verifyAdmin()) {
      return NextResponse.json({ error: 'Unauthorized - admin login required' }, { status: 401 });
    }

    await dbConnect();

    const users = await User.find({})
      .select('-password -resetPasswordToken -resetPasswordExpire')
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    const [total, active, googleUsers, vendors] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ status: 'active' }),
      User.countDocuments({ authProvider: 'google' }),
      User.countDocuments({ role: 'vendor' }),
    ]);

    return NextResponse.json({
      users,
      stats: { total, active, googleUsers, vendors },
    });
  } catch (error) {
    console.error('Users GET error:', error);
    return NextResponse.json(
      { error: 'Failed to load users: ' + error.message, users: [], stats: { total: 0, active: 0, googleUsers: 0, vendors: 0 } },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    if (!verifyAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, status, role } = await request.json();
    if (!id) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    await dbConnect();
    const updateData = {};
    if (status) updateData.status = status;
    if (role) updateData.role = role;

    const updated = await User.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    ).select('-password -resetPasswordToken -resetPasswordExpire');

    if (!updated) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, user: updated });
  } catch (error) {
    console.error('Users PUT error:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!verifyAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    await dbConnect();
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Users DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}
