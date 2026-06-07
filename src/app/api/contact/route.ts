import { NextRequest, NextResponse } from 'next/server';
import { db, isDbAvailable } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, message' },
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

    const contactData = {
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
    };

    if (!isDbAvailable() || !db) {
      // Database not available (e.g., Vercel serverless without persistent DB)
      // Log the contact data and return success so the user experience is not broken
      console.log('[contact] DB unavailable — logging contact data:', JSON.stringify(contactData, null, 2));
      return NextResponse.json(
        {
          success: true,
          message: 'Message sent successfully! We will get back to you soon.',
          contact: {
            id: 'pending',
          },
        },
        { status: 201 }
      );
    }

    const contact = await db.contactMessage.create({
      data: contactData,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully! We will get back to you soon.',
        contact: {
          id: contact.id,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}
