export function formatPhone(phone?: string | null) {
  if (!phone) return "";

  // remove tudo que não for número
  const digits = phone.replace(/\D/g, "");

  // celular com DDI (55)
  if (digits.length === 13 && digits.startsWith("55")) {
    return `+55 (${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`;
  }

  // celular padrão BR (11 dígitos)
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  // fixo (10 dígitos)
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  // fallback (não quebra a tela)
  return phone;
}
