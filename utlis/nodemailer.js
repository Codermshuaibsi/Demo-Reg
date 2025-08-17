
const nodemailer = require("nodemailer");

const sendOTP = async (email, otp) => {
  try {
    
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS, 
      },
    });


    const mailOptions = {
      from: `"Your App Name" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Code",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2>Your Verification Code</h2>
          <p>Use the OTP below to complete your verification:</p>
          <h3 style="color: #2e86de; font-size: 24px;">${otp}</h3>
          <p>This code is valid for <b>5 minutes</b>.</p>
          <br/>
          <p>If you didn’t request this, you can ignore this email.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(" OTP sent to:", email);
  } catch (error) {
    console.error(" Error sending OTP:", error);
    throw error;
  }
};

module.exports = sendOTP;
