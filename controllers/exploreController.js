import nodemailer from "nodemailer";

export const subscribeEmail = async (req, res) => {
  const { email } = req.body;

  try {
    // Set up transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // or use "hotmail", etc.
      auth: {
        user: process.env.EMAIL_USER,       // your email (e.g., gmail)
        pass: process.env.EMAIL_PASS,       // app password
      },
    });

    // Mail options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "hashirzubair800@gmail.com",   // where you want to receive email
      subject: "New Subscription on HOMO",
      text: `New user subscribed: ${email}`,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: "Email sent" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Email failed" });
  }
};
