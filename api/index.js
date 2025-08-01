import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import filterRoutes from './routes/filter.route.js';
import userRouter from './routes/user.route.js';
import authRouter from './routes/auth.route.js';
import postRouter from './routes/post.route.js'; // <-- add this
import cookieParser from 'cookie-parser';
import path from 'path';
import cors from 'cors';

const app = express();
const __dirname = path.resolve();

console.log('Allowed CORS origin:', process.env.CLIENT_ORIGIN);





app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "https://campusdiarizz-2.onrender.com", // ✅ allow local frontend
  credentials: true,               // ✅ allow cookies/session if needed
}));





mongoose
  .connect(process.env.MONGO)
  .then(() => {
    console.log('Connected to MongoDB!');
  })
  .catch((err) => {
    console.log(err);
  });

// routes
app.use('/api/user', userRouter);
app.use('/api/auth', authRouter);
app.use('/api/filter', filterRoutes);
app.use('/api/post', postRouter); // <-- add this

// // static files
app.use(express.static(path.join(__dirname, '/client/dist')));

// // fallback
app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'client', 'dist', 'index.html'));
});

// error handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});

// start server
app.listen(process.env.PORT , () => {
  console.log('Server is running on port 5000!');
});
