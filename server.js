import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

// In-memory store for contact form submissions (replaces PHP mail handler)
const contactMessages = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Handle contact form endpoint previously served by PHP
app.post('/assets/php/contact-form.php', (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !subject) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }
  contactMessages.push({
    name: String(name).trim(),
    email: String(email).trim(),
    subject: String(subject).trim(),
    message: String(message || '').trim(),
    receivedAt: new Date().toISOString(),
  });
  return res.status(200).json({ ok: true });
});

// Prevent exposing server/config files via static middleware
app.use((req, res, next) => {
  const blocked = ['/server.js', '/package.json', '/package-lock.json', '/metadata.json'];
  if (blocked.includes(req.path)) {
    return res.status(404).send('Not Found');
  }
  next();
});

app.use(express.static(__dirname, { index: 'index.html' }));

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
