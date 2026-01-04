import express from 'express';
import whatsappRoutes from './modules/webhook/whatsapp.route.js';

export const app = express();

app.use(express.json());
app.use(whatsappRoutes);
app.get('/', (req, res) => {
  res.send('Hello, world!')
});

app.get('/health', (req, res) => {
  res.status(200).send('OK')
});
