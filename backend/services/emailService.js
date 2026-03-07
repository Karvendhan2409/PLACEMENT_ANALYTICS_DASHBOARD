const nodemailer = require("nodemailer");

// Create transporter - configure with environment variables
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.log("Email service not configured properly:", error.message);
  } else {
    console.log("Email service is ready to send messages");
  }
});

/**
 * Send email notification
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.title - Notification title
 * @param {string} options.message - Notification message
 * @param {string} options.actionUrl - Optional action URL
 * @returns {Promise}
 */
const sendEmailNotification = async (options) => {
  const { to, subject, title, message, actionUrl } = options;

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.log("Email not configured. Skipping email notification:", subject);
    return null;
  }

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5; border-radius: 8px;">
      <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h2 style="color: #333; margin-top: 0;">${title}</h2>
        <p style="color: #666; line-height: 1.6; font-size: 14px;">${message}</p>
        ${
          actionUrl
            ? `<div style="margin-top: 20px;">
            <a href="${actionUrl}" style="display: inline-block; background-color: #1976d2; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; font-weight: bold;">View Details</a>
          </div>`
            : ""
        }
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #999; font-size: 12px;">
          This is an automated notification from Placement Analytics App.
          <br/>
          If you no longer wish to receive these emails, you can disable notifications in your profile settings.
        </p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to,
    subject,
    html: htmlContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Failed to send email:", error.message);
    return false;
  }
};

module.exports = {
  sendEmailNotification,
};
