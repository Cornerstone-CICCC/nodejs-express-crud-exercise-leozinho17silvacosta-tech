import express, { Request, Response } from 'express';
import productRoutes from './routes/productRoutes';

// CREATE SERVER:

const app = express();

// MIDDLEWARE:

app.use(express.json());

// ROUTES:

app.use('/products', productRoutes);

// FALLBACK 404:

app.use((req: Request, res: Response) => {
  res.status(404).send('Invalid route!');
});

// START SERVER:

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});