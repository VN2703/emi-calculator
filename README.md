# EMI Calculator
A loan EMI calculator built with React and Vite.

## How to run
    npm install
    npm run dev

## Features
- Inputs for loan amount, annual interest rate and tenure
- Shows monthly EMI and total interest
- Shows a message for invalid input
- Calculation logic (emi.js) is separate from the form

## Validation rules
- Loan amount must be more than 0
- Interest rate must be between 0 and 50
- Months must be a whole number from 1 to 360

## Assumptions
- Interest rate is per year, tenure is in months

## What I would improve
- Add a month-by-month repayment table showing principal and interest
- Add tests for calculateEmi, including the 0% interest case

## Help used
I used an AI assistant for guidance, code snippets, styling steps and parts of this README.