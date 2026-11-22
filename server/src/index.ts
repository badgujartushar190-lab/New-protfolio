import { app } from './app';
import dotenv from 'dotenv';
import { prisma } from './config/db';

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🎬 TUSHA.FX Backend Server Live`);
  console.log(`🚀 REST APIs:  http://localhost:${PORT}/api`);
  console.log(`🛡️  Health:    http://localhost:${PORT}/api/health`);
  console.log(`📂 Uploads:   http://localhost:${PORT}/uploads`);
  console.log(`======================================================\n`);
});

// Graceful Shutdown
const handleShutdown = async (signal: string) => {
  console.log(`\nReceived ${signal}. Shutting down TUSHA.FX server gracefully...`);
  server.close(async () => {
    await prisma.$disconnect();
    console.log('Database connections closed. Process terminated.');
    process.exit(0);
  });
};

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));
