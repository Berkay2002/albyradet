import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    // Parse the request body
    const { name, personalNumber, address, phone, email, occupation, howFound, greeting } = await req.json();

    // Input validation
    if (!name || !personalNumber || !address || !phone || !email || !occupation || !howFound) {
      return new Response(JSON.stringify({ 
        message: 'Alla obligatoriska fält måste fyllas i',
        missingFields: {
          name: !name,
          personalNumber: !personalNumber,
          address: !address,
          phone: !phone,
          email: !email,
          occupation: !occupation,
          howFound: !howFound
        }
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Email validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return new Response(JSON.stringify({ 
        message: 'Ogiltig e-postadress' 
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Generate simple timestamp-based reference ID
    const submissionId = `APP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Verify email environment variables
    if (!process.env.STRATO_EMAIL || !process.env.STRATO_EMAIL_PASSWORD) {
      console.error('Email credentials not properly configured');
      return new Response(JSON.stringify({ 
        message: 'E-postkonfiguration saknas. Kontakta administratören.' 
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Create email transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.strato.com',
      port: 587,
      secure: false, // Use STARTTLS
      requireTLS: true,
      auth: {
        user: process.env.STRATO_EMAIL,
        pass: process.env.STRATO_EMAIL_PASSWORD,
      },
      connectionTimeout: 20000,
      socketTimeout: 30000,
    });

    // Verify SMTP connection
    try {
      await transporter.verify();
      console.log('SMTP server ready');
    } catch (error) {
      console.error('SMTP connection error:', error);
      return new Response(JSON.stringify({ 
        message: 'E-postserver ej tillgänglig. Försök igen senare.',
        submissionId
      }), {
        status: 503, // Service unavailable
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Prepare email content
    const mailOptions = {
      from: process.env.STRATO_EMAIL,
      to: process.env.CONTACT_EMAIL || 'kontakt@albyradet.se',
      cc: process.env.CC_EMAIL || 'Muhammet@albyradet.se',
      subject: `Ny medlemsansökan från ${name} (ID: ${submissionId})`,
      text: `
En ny medlemsansökan har tagits emot:

Ansöknings-ID: ${submissionId}
Namn: ${name}
Personnummer: ${personalNumber}
Adress: ${address}
Telefonnummer: ${phone}
E-postadress: ${email}
Sysselsättning: ${occupation}
Hur hittade de oss: ${howFound}
Hälsning: ${greeting || 'Ingen hälsning'}

Ansökan mottagen: ${new Date().toLocaleString('sv-SE')}

---
Denna ansökan skickades via Albyradets medlemsformulär.
      `.trim(),
    };

    // Send email
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully for application:', submissionId);

    // Return success response
    return new Response(JSON.stringify({ 
      message: 'Ansökan har skickats!',
      submissionId
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error processing membership application:', error);

    return new Response(JSON.stringify({ 
      message: 'Ett tekniskt fel uppstod. Försök igen senare.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}