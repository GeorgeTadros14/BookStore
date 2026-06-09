const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Bookstore API is running!' });
});

// Add these two lines
app.use('/api/auth',    require('./routes/authRoutes'))
app.use('/api/books',   require('./routes/bookRoutes'));
app.use('/api/authors', require('./routes/authorRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});