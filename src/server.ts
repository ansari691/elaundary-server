import app, { initializeServer } from './app';
import { NODE_ENV, PORT } from './config';

const env: string = NODE_ENV || 'development';
const port: string | number = PORT || 3000;

// Initialize the server
initializeServer();

// Export for Vercel
export default app;

// Only start the server if not in production (Vercel handles this)
if (process.env.NODE_ENV !== 'production') {
  const server = app.listen(port, () => {
    console.log(`=================================`);
    console.log(`======= ENV: ${env} =======`);
    console.log(`🚀 App listening on the port ${port}`);
    console.log(`=================================`);
  });
  
  // Export server for testing purposes
  module.exports = { server };
}
