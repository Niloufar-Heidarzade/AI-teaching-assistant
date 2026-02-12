const express = require('express');
const app = express();
const healthRoute = require('./routes/health.route');
require('dotenv').config();

app.get("/" , healthRoute);

const port = process.env.PORT;
app.listen(port , () => {
  console.log(`server is running on http://localhost:${port}`);
});