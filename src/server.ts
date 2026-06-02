import express from 'express';
import dotenv from 'dotenv';
import usuarioRoutes from './routes/usuario.routes';
import analiseRoutes from './routes/analise.routes';
import resultadoAnaliseRoutes from './routes/resultadoanalise.routes';
import golpebaseRoutes from './routes/golpebase.routes';
import ocrRoutes from './routes/ocr.routes';

dotenv.config();

const app = express();

app.use(express.json());

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/analises', analiseRoutes);
app.use('/api/resultados', resultadoAnaliseRoutes);
app.use('/api/golpes', golpebaseRoutes);
app.use('/api/ocr', ocrRoutes);

const port = process.env.PORT || 3000;
app.listen(Number(port), () => {
  console.log(`Server rodando na porta ${port}`);
});
