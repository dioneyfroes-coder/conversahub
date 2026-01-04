export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '')
}
// Essa função remove todos os caracteres não dígitos de uma string de número de telefone.
