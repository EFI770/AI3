import { app } from './app';
import { config } from './config/env';
import { logger } from './utils/logger';

const PORT = config.port;

app.listen(PORT, () => {
  logger.info(`AI5 Server running on port ${PORT}`);
  logger.info(`Environment: ${config.nodeEnv}`);
});
