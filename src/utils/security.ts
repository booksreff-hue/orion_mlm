export const maskAadhaar = (aadhaar: string): string => {
  if (!aadhaar || aadhaar.length < 4) return 'XXXX-XXXX-XXXX';
  return `XXXX-XXXX-${aadhaar.slice(-4)}`;
};

export const maskMobile = (mobile: string): string => {
  if (!mobile || mobile.length < 5) return '+91 XXXXX XXXXX';
  return `+91 XXXXX ${mobile.slice(-5)}`;
};

export const maskName = (name: string): string => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return name[0] + '***';
  const firstName = parts[0];
  const lastName = parts.slice(1).join(' ');
  const maskedLast = lastName.replace(/./g, '*');
  return `${firstName} ${maskedLast}`;
};

export const sanitize = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

export const secureCopy = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
    setTimeout(() => {
      navigator.clipboard.writeText('').catch(() => {});
    }, 60000);
  } catch {
    throw new Error('Failed to copy to clipboard');
  }
};

export const generateTempPassword = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let password = '';
  for (let i = 0; i < 8; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

export const generateMemberId = (): string => {
  const digits = '0123456789';
  let id = 'OM';
  for (let i = 0; i < 7; i++) {
    id += digits.charAt(Math.floor(Math.random() * digits.length));
  }
  return id;
};

export const formatAadhaarInput = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 12);
  if (digits.length <= 4) return digits;
  if (digits.length <= 8) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8)}`;
};

export const formatMobileInput = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
};