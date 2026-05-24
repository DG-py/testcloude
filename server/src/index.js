import { createApp } from './app.js';
import { config } from './config/env.js';

const app = createApp();

app.listen(config.port, () => {
  console.log(`Kitchen Visualizer API listening on http://localhost:${config.port}`);
});
