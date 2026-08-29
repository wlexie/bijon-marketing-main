// app/api/sheets/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Your Google Sheets Webhook URL
    const GOOGLE_SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    
    if (!GOOGLE_SHEETS_WEBHOOK_URL) {
      throw new Error('Google Sheets Webhook URL not configured');
    }

    // Send to Google Sheets
    const response = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Order sent to Google Sheets' 
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to send to Google Sheets' },
      { status: 500 }
    );
  }
}