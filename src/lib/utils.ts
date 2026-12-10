import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function normalizeExternalUrl(url: string): string {
  const trimmed = url.trim()
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  return `https://${trimmed}`
}

export function openContactEmail(params: {
  toEmail: string
  recipientName: string
  senderName: string
  senderEmail: string
  subject: string
  message: string
}): 'gmail' | 'mailto' {
  const { toEmail, recipientName, senderName, senderEmail, subject, message } = params
  const body = `Hi ${recipientName},\n\nMy name is ${senderName}.\n\n${message}\n\nYou can reach me at: ${senderEmail}`

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    toEmail
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const popup = window.open(gmailUrl, '_blank', 'noopener,noreferrer')
  if (popup) {
    return 'gmail'
  }

  const mailtoLink = `mailto:${toEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`
  window.location.href = mailtoLink
  return 'mailto'
}
