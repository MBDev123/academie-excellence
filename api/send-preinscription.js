import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée",
    });
  }

  try {
    const {
      parent_name,
      email,
      phone,
      student_name,
      level,
      message,
    } = req.body;

    if (!parent_name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: "Veuillez remplir les champs obligatoires.",
      });
    }

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
        <h2>Nouvelle demande de pré-inscription</h2>
        <p><strong>Nom du parent :</strong> ${parent_name}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Téléphone :</strong> ${phone}</p>
        <p><strong>Nom de l’enfant :</strong> ${student_name || "-"}</p>
        <p><strong>Niveau demandé :</strong> ${level || "-"}</p>
        <p><strong>Message :</strong></p>
        <p>${message}</p>
      </div>
    `;

    const data = await resend.emails.send({
      from: "Préinscription École <onboarding@resend.dev>",
      to: ["melissabnl27@gmail.com"],
      subject: "Nouvelle demande de pré-inscription",
      reply_to: email,
      html: htmlContent,
    });

    return res.status(200).json({
      success: true,
      message: "Demande envoyée avec succès.",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur serveur lors de l’envoi.",
      error: error.message,
    });
  }
}