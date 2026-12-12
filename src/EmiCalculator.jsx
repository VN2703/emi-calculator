import { useState } from 'react';
import { calculateEmi } from './emi';

function getError(amount, rate, months) {
  if (amount !== '' && Number(amount) <= 0) return 'Loan amount must be more than 0';
  if (rate !== '' && (Number(rate) < 0 || Number(rate) > 50)) return 'Interest rate must be between 0 and 50';
  if (months !== '' && Number(months) <= 0) return 'Months must be more than 0';
  if (months !== '' && !Number.isInteger(Number(months))) return 'Months must be a whole number';
  if (months !== '' && Number(months) > 360) return 'Months cannot be more than 360'; 
  return '';
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [months, setMonths] = useState('');

  const error = getError(amount, rate, months);

  // calculate only when all three are filled and there is no error
  const ready =
    amount !== '' && rate !== '' && months !== '' && error === '';

  const result = ready
    ? calculateEmi(Number(amount), Number(rate), Number(months))
    : null;

  return (
    <div>
      <h1>EMI Calculator</h1>

      <label>
        Loan amount
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>

      <label>
        Annual interest rate (%)
        <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} />
      </label>

      <label>
        Months
        <input type="number" value={months} onChange={(e) => setMonths(e.target.value)} />
      </label>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div>
          <p>Monthly EMI: ₹{result.emi.toFixed(2)}</p>
          <p>Total interest: ₹{result.totalInterest.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}