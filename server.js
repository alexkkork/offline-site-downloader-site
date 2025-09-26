import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'public, max-age=60');
  next();
});

app.get('/healthz', (req, res) => res.status(200).send('ok'));

app.use('/assets', express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

const indexHtml = fs.readFileSync(path.join(__dirname, 'views', 'index.html'), 'utf8');
const privacyHtml = fs.readFileSync(path.join(__dirname, 'views', 'privacy.html'), 'utf8');

app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(indexHtml);
});

app.get('/privacy', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(privacyHtml);
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log('Site listening on', port);
});


