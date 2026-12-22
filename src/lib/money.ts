const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Formata centavos como "R$ 89,90". */
export function formatBRL(cents: number): string {
  return brl.format(cents / 100);
}
