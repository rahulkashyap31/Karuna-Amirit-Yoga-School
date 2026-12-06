export function formatWhatsAppUrl(phoneRaw: string, message: string): string {
  const digits = phoneRaw.replace(/\D/g, '');
  // Default India country code 91 when 10 digits provided
  const international = digits.length === 10 ? `91${digits}` : digits || '919557961806';
  return `https://wa.me/${international}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppInquiry(phoneRaw: string, message: string): void {
  const url = formatWhatsAppUrl(phoneRaw, message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
