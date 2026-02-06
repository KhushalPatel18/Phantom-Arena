import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendRegistrationEmail = async (userEmail, username, tournamentTitle, adminContact) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: userEmail,
        subject: `Tournament Registration Pending - ${tournamentTitle}`,
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
                <h2 style="color: #ff003c;">Registration Received!</h2>
                <p>Hello <strong>${username}</strong>,</p>
                <p>Your registration for the tournament <strong>${tournamentTitle}</strong> has been received and is currently <strong>PENDING</strong>.</p>
                <p>To finalize your registration and secure your slot, please contact the admin directly:</p>
                <div style="background: #fff; padding: 15px; border-radius: 8px; border-left: 4px solid #ff003c; margin: 20px 0;">
                    <p style="margin: 0; font-size: 18px; font-weight: bold;">Admin Contact: ${adminContact}</p>
                </div>
                <p>Once your payment/details are verified, the admin will approve your entry.</p>
                <p>Good luck!</p>
                <p>Best regards,<br/>Phantom Arena Team</p>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        console.error('Email Error:', error);
        return false;
    }
};
