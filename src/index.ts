import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import 'express-async-errors';

import { initRoutes } from './routes';
import { errorHandler } from './shared/middleware/errorHandler';

const app = express();
app.use(helmet() as any);
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

initRoutes(app);

app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

export default app;
