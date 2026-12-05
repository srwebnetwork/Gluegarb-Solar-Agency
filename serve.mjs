import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, 'dist');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.disable('x-powered-by');

app.use(
  express.static(distDir, {
    extensions: ['html'],
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

app.use((req, res) => {
  const cleanPath = req.path.replace(/^\/+|\/+$/g, '').replace(/\.\./g, '');
  const candidate = cleanPath ? path.join(distDir, `${cleanPath}.html`) : path.join(distDir, 'index.html');
  if (fs.existsSync(candidate)) {
    res.sendFile(candidate);
    return;
  }
  const notFound = path.join(distDir, '404.html');
  if (cleanPath && fs.existsSync(notFound)) {
    res.status(404).sendFile(notFound);
    return;
  }
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Gluegarb Infotech portal listening on http://0.0.0.0:${port}`);
});
