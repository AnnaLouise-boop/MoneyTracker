const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const entriesRouter = require('./routes/entries');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/moneytracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use('/api/entries', entriesRouter);

app.listen(3001, () => console.log('Backend running on http://localhost:3001'));