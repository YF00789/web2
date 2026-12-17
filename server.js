const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function getBmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { label: 'Overweight', className: 'overweight' };
  return { label: 'Obese', className: 'obese' };
}

function renderResultPage(content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Result</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="container">
    <h1>BMI Calculator</h1>
    ${content}
    <a class="btn back-btn" href="/">Calculate Again</a>
  </main>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);
  
  if (
    !req.body.weight ||
    !req.body.height ||
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    return res.status(400).send(
      renderResultPage(
        `<div class="result error">Please enter valid positive numbers for weight and height.</div>`
      )
    );
  }

  const bmi = weight / (height * height);
  const { label, className } = getBmiCategory(bmi);

  res.send(
    renderResultPage(
      `<div class="result ${className}">
        <p class="bmi-value">${bmi.toFixed(2)}</p>
        <p class="bmi-category">${label}</p>
      </div>`
    )
  );
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});