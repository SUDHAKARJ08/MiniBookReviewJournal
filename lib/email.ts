// Email notification service
interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  // In a real application, you would use a service like:
  // - SendGrid
  // - Mailgun
  // - AWS SES
  // - Nodemailer with SMTP

  console.log(`📧 Email would be sent to: ${to}`)
  console.log(`📧 Subject: ${subject}`)
  console.log(`📧 Content: ${html}`)

  // For demo purposes, we'll just log the email
  // In production, implement actual email sending
  return Promise.resolve({ success: true })
}

export function generateReviewStatusEmail(username: string, bookTitle: string, status: string) {
  const statusMessages = {
    approved: {
      subject: "Your book review has been approved! 📚",
      message: "Great news! Your review has been approved and is now visible to other readers.",
      color: "#10B981",
    },
    rejected: {
      subject: "Your book review needs revision 📝",
      message: "Your review has been rejected. Please check our guidelines and feel free to submit a revised version.",
      color: "#EF4444",
    },
  }

  const statusInfo = statusMessages[status as keyof typeof statusMessages]

  return {
    subject: statusInfo.subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: ${statusInfo.color}; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0;">Book Review Journal</h1>
        </div>
        <div style="padding: 20px; background-color: #f9f9f9;">
          <h2>Hello ${username}!</h2>
          <p>Your review for "<strong>${bookTitle}</strong>" has been ${status}.</p>
          <p>${statusInfo.message}</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" 
               style="background-color: ${statusInfo.color}; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
              View Your Reviews
            </a>
          </div>
          <p style="color: #666; font-size: 14px;">
            Thank you for being part of our reading community!
          </p>
        </div>
        <div style="background-color: #333; color: white; padding: 10px; text-align: center; font-size: 12px;">
          © 2024 Book Review Journal. All rights reserved.
        </div>
      </div>
    `,
  }
}
