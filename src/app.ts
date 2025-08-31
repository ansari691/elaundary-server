import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { CREDENTIALS, ORIGIN } from './config';
import { ErrorMiddleware } from './middlewares/error.middleware';
import AuthRoute from './routes/auth.route';
import UserRoute from './routes/users.route';
import ProductRoute from './routes/product.route';

const app: express.Application = express();

function initializeMiddlewares() {
  app.use(cors({ 
    origin: ORIGIN === '*' ? true : ORIGIN, 
    credentials: CREDENTIALS 
  }));
  app.use(helmet({
    contentSecurityPolicy: false, // Disable for Vercel compatibility
  }));
  app.use(compression());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(cookieParser());
}

function initializeSwagger() {
  const options = {
    swaggerDefinition: {
      info: {
        title: 'REST API',
        version: '1.0.0',
        description: 'Example docs',
      },
    },
    apis: ['swagger.yaml'],
  };

  const specs = swaggerJSDoc(options);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
}

function initializeErrorHandling() {
  app.use(ErrorMiddleware);
}

function initializeRoutes(){
  app.get('/', (req, res) => {
    return res.json({
      message: 'Express Enterprise API is running!',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development'
    });
  });
  
  app.get('/health', (req, res) => {
    return res.json({ 
      status: 'OK', 
      timestamp: new Date().toISOString() 
    });
  });

  app.use('/api/auth', AuthRoute);
  app.use('/api/users', UserRoute);
  app.use('/api/products', ProductRoute);
}

export const initializeServer = () => {
  initializeMiddlewares();
  initializeRoutes();
  initializeSwagger();
  initializeErrorHandling();
}

export default app
