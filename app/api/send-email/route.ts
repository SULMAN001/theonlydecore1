import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { user_name, user_date, user_time, consultation_method, user_message } = await req.json();

    // 1. Setup SMTP Transport (Gmail Example)
    // For Gmail: Use an "App Password", not your regular password
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'theonlydecore@gmail.com',
        pass: 'tdrr asfq psnp bfqs', // 16-character code from Google App Passwords
      },
    });

    const mailOptions = {
      from: 'theonlydecore@gmail.com',
      to: 'theonlydecore@gmail.com',
      subject: `New Consultation Request: ${user_name}`,
      html: `
        <div style="font-family: serif; padding: 20px; border: 1px solid #D4AF37;">
          <h2 style="color: #1A1A1B;">New Consultation Booking</h2>
          <p><strong>Name:</strong> ${user_name}</p>
          <p><strong>Date:</strong> ${user_date}</p>
          <p><strong>Time:</strong> ${user_time}</p>
          <p><strong>Method:</strong> ${consultation_method}</p>
          <p><strong>Message:</strong> ${user_message}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Failed to send email' }, { status: 500 });
  }
}