const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// отдать файл политики по корню
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'privacy_policy.html'));
});

// можно на всякий случай продублировать путь /privacy
app.get('/privacy', (req, res) => {
  res.sendFile(path.join(__dirname, 'privacy_policy.html'));
});

app.listen(PORT, () => {
  console.log(`RT Helper privacy running on port ${PORT}`);
});
