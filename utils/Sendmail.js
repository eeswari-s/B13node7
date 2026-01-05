import nodemailer from "nodemailer";

const sendMail = async (to) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
        subject:"you are loggedin successfully",
        text:"now we completed nodemailer class",
    });
};

export default  sendMail;