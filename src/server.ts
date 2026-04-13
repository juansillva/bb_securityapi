import express, { Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

const port = process.env.PORT || 3000;
app.listen(Number(port), () => {
  console.log(`Server running on port ${port}`);
});
