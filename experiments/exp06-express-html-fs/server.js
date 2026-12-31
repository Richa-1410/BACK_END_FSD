import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pagesDir = path.join(__dirname, 'pages');
const PORT = Number(process.env.PORT) || 3002;

const app = express();

function serveHtmlPage(filename) {
  return (req, res) => {
    const filePath = path.join(pagesDir, filename);
    fs.readFile(filePath, 'utf8', (err, html) => {
      if (err) {
        res.status(500).send('Error reading HTML file.');
        return;
      }
      res.status(200).type('html').send(html);
    });
  };
}

app.get('/', serveHtmlPage('index.html'));
app.get('/about', serveHtmlPage('about.html'));
app.get('/contact', serveHtmlPage('contact.html'));

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
