const express = require('express');
const cors = require('cors');

const shopsRouter = require('./routes/shops');
const ordersRouter = require('./routes/orders');
const adminRouter = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors()); // open CORS so the Vite dev frontend can call freely
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/shops', shopsRouter);
app.use('/api', ordersRouter);
app.use('/api/admin', adminRouter);

app.listen(PORT, () => {
  console.log(`CoffeeExpress API listening on http://localhost:${PORT}`);
});
