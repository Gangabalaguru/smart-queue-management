import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "gangab0934@gmail.com",
    pass: "pfbcwukegwfthclq",
  },
});

// ✅ TOKEN EMAIL
export const sendTokenEmail = async (to, data) => {
  try {
    await transporter.sendMail({
      from: '"Smart Queue System" <gangab0934@gmail.com>',
      to,
      subject: "Your Token is Confirmed 🎫",
      html: `
        <h2>Smart Queue System</h2>
        <p>Hello ${data.userName},</p>

        <p>Your token has been generated successfully.</p>

        <p><strong>Token:</strong> #${data.tokenNumber}</p>
        <p><strong>Shop:</strong> ${data.shopLocation}</p>
        <p><strong>People Ahead:</strong> ${data.peopleAhead}</p>
        <p><strong>Estimated Time:</strong> ${data.estimatedTime} mins</p>
      `,
    });

    console.log("✅ Token email sent");
  } catch (err) {
    console.error("❌ Email error:", err);
  }
};

// ✅ CANCEL EMAIL
export const sendCancelEmail = async (to, data) => {
  try {
    await transporter.sendMail({
      from: '"Smart Queue System" <gangab0934@gmail.com>',
      to,
      subject: "Your Token has been Cancelled ❌",
      html: `
        <h2>Smart Queue System</h2>
        <p>Hello ${data.userName},</p>

        <p>Your token has been cancelled.</p>

        <p><strong>Token:</strong> #${data.tokenNumber}</p>
        <p><strong>Shop:</strong> ${data.shopLocation}</p>
      `,
    });

    console.log("📩 Cancel email sent");
  } catch (err) {
    console.error(" Cancel email error:", err);
  }
};