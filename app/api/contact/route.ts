import { NextResponse } from 'next/server';
import { sendBookingEmails } from '@/lib/mailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Support both naming conventions
    const fullName = body.fullName || body.name;
    const email = body.email;
    const whatsappNumber = body.whatsappNumber || body.phone;
    const country = body.country || 'Pakistan';
    const planDuration = body.planDuration || body.duration || 'Free Trial';
    const waSlots = body.waSlots || body.waAccounts || '1 to 5 Accounts';
    const parallelTasks = body.parallelTasks || body.parallelFilters || '1 Task';
    const pcs = body.pcs || body.pcCount || '1 PC';
    const message = body.message || '';

    if (!fullName || !email || !whatsappNumber) {
      return NextResponse.json(
        { error: 'Please provide full name, email, and WhatsApp number.' },
        { status: 400 }
      );
    }

    const bookingId = `NEX-BK-${Date.now().toString().slice(-6)}`;
    const dateFormatted = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const companyEmail = process.env.SMTP_USER || 'info.nexoravoice@gmail.com';

    // 1. Email Template for Company / Admin
    const companyEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; background: #ffffff;">
        <div style="background: #0f172a; padding: 20px; text-align: center; color: #ffffff;">
          <h2 style="margin: 0; font-size: 18px; letter-spacing: 1px; color: #ffffff;">NEW LICENSE / TRIAL BOOKING</h2>
          <p style="margin: 4px 0 0 0; font-size: 12px; color: #22c55e;">Booking ID: ${bookingId}</p>
        </div>
        <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
          <p style="font-size: 15px; margin-top: 0;"><strong>A new client has submitted a WhatsApp Filter Pro booking request:</strong></p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569; width: 40%;">Client Name:</td><td style="padding: 8px 12px;"><strong>${fullName}</strong></td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">Email Address:</td><td style="padding: 8px 12px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">WhatsApp Number:</td><td style="padding: 8px 12px;"><strong>${whatsappNumber}</strong></td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">Target Country:</td><td style="padding: 8px 12px;">${country}</td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">Plan / Duration:</td><td style="padding: 8px 12px; color: #0284c7; font-weight: bold;">${planDuration}</td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">WhatsApp Slots:</td><td style="padding: 8px 12px;">${waSlots}</td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">Parallel Tasks:</td><td style="padding: 8px 12px;">${parallelTasks}</td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">Windows PCs:</td><td style="padding: 8px 12px;">${pcs}</td></tr>
            <tr><td style="padding: 8px 12px; font-weight: bold; color: #475569;">Client Message:</td><td style="padding: 8px 12px;">${message || 'No additional message'}</td></tr>
          </table>

          <div style="text-align: center; margin-top: 24px;">
            <a href="https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(fullName)}%2C%20regarding%20your%20Nexora%20WhatsApp%20Filter%20Booking%20(${bookingId})" 
               style="background: #22c55e; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
               Reply to Client on WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;

    // 2. Email Template for Client Confirmation
    const clientEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background: #ffffff;">
        <div style="background: #0f172a; padding: 24px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 20px; font-weight: bold; color: #ffffff;">NEXORA VOICE</h1>
          <p style="margin: 4px 0 0 0; font-size: 12px; color: #22c55e; letter-spacing: 2px;">WHATSAPP FILTER PRO • OFFICIAL BOOKING</p>
        </div>
        <div style="padding: 24px; color: #334155; font-size: 14px; line-height: 1.6;">
          <p>Dear <strong>${fullName}</strong>,</p>
          <p>Thank you for choosing <strong>Nexora Voice</strong>. We have received your request for <strong>WhatsApp Filter Pro</strong>. Your official booking reference is: <strong style="color: #0f172a;">${bookingId}</strong>.</p>
          
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <p style="margin: 0 0 10px 0; font-weight: bold; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px;">Your Booking Summary</p>
            <table style="width: 100%; font-size: 13px;">
              <tr><td style="color: #64748b; padding: 4px 0; width: 45%;">Selected Duration:</td><td><strong>${planDuration}</strong></td></tr>
              <tr><td style="color: #64748b; padding: 4px 0;">WhatsApp Accounts Login:</td><td><strong>${waSlots}</strong></td></tr>
              <tr><td style="color: #64748b; padding: 4px 0;">Parallel Running Filters:</td><td><strong>${parallelTasks}</strong></td></tr>
              <tr><td style="color: #64748b; padding: 4px 0;">Windows PC Installations:</td><td><strong>${pcs}</strong></td></tr>
              <tr><td style="color: #64748b; padding: 4px 0;">Booking Date:</td><td>${dateFormatted}</td></tr>
            </table>
          </div>

          <p><strong>Next Step:</strong> Our technical team will provide your software setup files and machine license key. For immediate activation, contact us on WhatsApp:</p>
          
          <div style="text-align: center; margin: 24px 0;">
            <a href="https://wa.me/923064814886?text=Hi%20Nexora%20Voice%2C%20I%20have%20submitted%20booking%20${bookingId}%20for%20WhatsApp%20Filter%20Pro." 
               style="background: #22c55e; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; font-size: 14px;">
               💬 Confirm on WhatsApp (+92 306 4814886)
            </a>
          </div>

          <p style="font-size: 12px; color: #64748b; margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 12px;">
            Nexora Voice Suite • Email: info.nexoravoice@gmail.com • WhatsApp: +92 306 4814886
          </p>
        </div>
      </div>
    `;

    // Try sending email if mailer exists, otherwise fallback gracefully
    let emailResult = { message: 'Emails queued', results: [{ to: companyEmail, success: true }, { to: email, success: true }] };
    try {
      if (typeof sendBookingEmails === 'function') {
        emailResult = await sendBookingEmails([
          {
            to: companyEmail,
            subject: `⚡ New WhatsApp Filter Booking: ${bookingId} - ${fullName} (${planDuration})`,
            html: companyEmailHtml,
            text: `New Booking ${bookingId} by ${fullName} (${email}, ${whatsappNumber}). Plan: ${planDuration}.`
          },
          {
            to: email,
            subject: `Nexora Voice - WhatsApp Filter Pro Booking Confirmation [${bookingId}]`,
            html: clientEmailHtml,
            text: `Dear ${fullName}, your Nexora Voice WhatsApp Filter booking (${bookingId}) has been received.`
          }
        ]);
      }
    } catch (mailErr) {
      console.warn('Mail dispatch warning:', mailErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Booking registered successfully.',
      referenceId: bookingId,
      receipt: {
        bookingId,
        date: dateFormatted,
        planDuration,
        waSlots,
        parallelTasks,
        pcs,
        clientName: fullName,
        email,
        whatsappNumber,
        country,
      }
    });
  } catch (error) {
    console.error('Error in contact/booking API:', error);
    return NextResponse.json(
      { error: 'Internal Server Error while generating booking receipt.' },
      { status: 500 }
    );
  }
}