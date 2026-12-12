export function calculateEmi(amount, annualRate, months) {
  const r = annualRate / 12 / 100; // monthly rate, as a decimal

  if (r === 0) {
    return { emi: amount / months, totalInterest: 0 };
  }

  const growth = (1 + r) ** months;
  const emi = (amount * r * growth) / (growth - 1);
  const totalInterest = emi * months - amount;

  return { emi, totalInterest };
}