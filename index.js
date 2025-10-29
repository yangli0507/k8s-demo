import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from a container',
    service: 'hello-node',
    pod: process.env.POD_NAME || 'unknown',
    time: new Date().toISOString(),
   });
});

app.get('/healthz', (req, res) => res.sendStatus(200).send('ok'));
app.get('/readyz', (req, res) => res.sendStatus(200).send('ready'));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});