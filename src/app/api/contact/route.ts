import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, company, budget, message, consent } = body;

    // Basic validation
    if (!name || !email || !message || !consent) {
      return NextResponse.json(
        { error: 'Veuillez remplir tous les champs obligatoires' },
        { status: 400 }
      );
    }

    // Transporter configuration
    // Using environment variables for security
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to self
      replyTo: email,
      subject: `🚀 Nouveau projet : ${name} (${company || 'Particulier'})`,
      text: `
        Nouveau message de contact via le portfolio

        Détails du contact :
        -------------------
        Nom : ${name}
        Email : ${email}
        Entreprise : ${company || 'Non renseigné'}
        Budget : ${budget || 'Non renseigné'}
        
        Message :
        -------------------
        ${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #c69171;">Nouveau message de contact</h2>
          <div style="background-color: #f4ebe2; padding: 20px; border-radius: 10px;">
            <p><strong>Nom :</strong> ${name}</p>
            <p><strong>Email :</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Entreprise :</strong> ${company || 'Non renseigné'}</p>
            <p><strong>Budget :</strong> ${budget || 'Non renseigné'}</p>
          </div>
          <div style="margin-top: 20px;">
            <h3 style="color: #333;">Message :</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de l'email. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
