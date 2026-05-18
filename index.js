const express = require('express');
const helmet = require('helmet');
const app = express();

app.use(helmet());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'paywave-demo' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PayWave Demo API running on port ${PORT}`);
});
