
// Formata o valor digitado no padrão brasileiro
export function formatCurrencyInput(value) {
  const digits = String(value)
    .replace(/\D/g, "")
    .slice(0, 12);

  if (!digits) return "";

  const number = Number(digits) / 100;

  return number.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Converte o valor formatado em número
export function parseCurrency(value) {
  if (!value) return 0;

  return Number(
    value
      .replace(/\./g, "")
      .replace(",", ".")
  );
}