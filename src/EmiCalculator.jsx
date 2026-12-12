import { useState } from 'react';
import { calculateEmi } from './emi';

export default function EmiCalculator() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [months, setMonths] = useState('');

  // calculate only when all three are filled and the values make sense
  const ready =
    amount !== '' && rate !== '' && months !== '' &&
    Number(amount) > 0 && Number(rate) >= 0 && Number(months) > 0;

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

      {result && (
        <div>
          <p>Monthly EMI: ₹{result.emi.toFixed(2)}</p>
          <p>Total interest: ₹{result.totalInterest.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}