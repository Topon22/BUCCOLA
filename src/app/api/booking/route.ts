import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      service,
      propertyType,
      address,
      city,
      message,
      preferredDate,
      preferredTime,
    } = body;

    // Validation
    if (!firstName || !lastName || !email || !phone || !service) {
      return NextResponse.json(
        { error: 'Missing required fields: firstName, lastName, email, phone, service' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    const booking = await db.booking.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        service,
        propertyType: propertyType || 'residential',
        address: address || null,
        city: city || null,
        message: message || null,
        preferredDate: preferredDate || null,
        preferredTime: preferredTime || null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Booking request submitted successfully! We will contact you within 24 hours.',
        booking: {
          id: booking.id,
          service: booking.service,
          status: booking.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { error: 'Failed to submit booking request. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const bookings = await db.booking.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return NextResponse.json({ bookings });
  } catch (error) {
    console.error('Fetch bookings error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}
