import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, 'dist');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.static(distDir, {extensions: ['html']}));

app.get('*', (req, res) => {
  const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
  const candidate = cleanPath ? path.join(distDir, `${cleanPath}.html`) : path.join(distDir, 'index.html');
  if (fs.existsSync(candidate)) {
    res.sendFile(candidate);
    return;
  }
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Gluegarb Infotech portal listening on http://0.0.0.0:${port}`);
});
