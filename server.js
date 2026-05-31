const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const authRouter = require('./routes/authRoutes');
const taskRouter = require('./routes/taskRoutes');
const AppError = require('./utils/AppError');

dotenv.config();

const app = express();

app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/tasks', taskRouter);

app.all(/(.*)/, (req, res, next) => {
  next(new AppError(`Не вдалося знайти маршрут ${req.originalUrl} на цьому сервері`, 404));
});

app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { error: err, stack: err.stack })
  });
});

const DB = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000;

mongoose.connect(DB)
  .then(() => {
    console.log('БД успішно підключено');
    app.listen(PORT, () => {
      console.log(`Сервер запущено на порту ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Помилка підключення до БД:', err);
  });