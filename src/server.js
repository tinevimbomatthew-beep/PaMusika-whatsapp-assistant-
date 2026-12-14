
import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    app: 'PaMusika Assistant',
    status: 'running',
    message: 'Business assistant server is online.'
  });
});

app.get('/api', (req, res) => {
  res.json({
    name: 'PaMusika Assistant',
    version: '1.0.0'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`PaMusika Assistant running on port ${PORT}`);
});
