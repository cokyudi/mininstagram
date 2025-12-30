import { createApp } from './app';
import https from 'https';
import fs from 'fs';

const port = process.env.PORT || 4000;

createApp().then((app) => {
  const key = fs.readFileSync("certs/localhost-key.pem");
  const cert = fs.readFileSync("certs/localhost.pem");

  https.createServer({ key, cert }, app)
    .listen(port, () => console.log(`HTTPS Server running on port ${port}`));
});