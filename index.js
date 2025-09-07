require('dotenv').config();
const express = require('express');
const apiRoutes = require('./routes/index.js');
const PORT = process.env.PORT || 5000;
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', apiRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
