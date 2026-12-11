
const mongoose = require('mongoose');
const app = require('../app');

let connecting = null;

async function connectOnce() {
  if (mongoose.connection.readyState === 1) return;

  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 8000
      })
      .catch((err) => {
        connecting = null;
        throw err;
      });
  }

  await connecting;
}

module.exports = async (req, res) => {
  try {
    await connectOnce();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);

    return res.status(500).json({
      message: 'Database connection failed. Check MONGO_URI and Atlas network access.'
    });
  }

  return app(req, res);
};
