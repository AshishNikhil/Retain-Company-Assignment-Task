const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

app.get('/', (_, res) => res.send('API is running'));
app.use('/', userRoutes);

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
