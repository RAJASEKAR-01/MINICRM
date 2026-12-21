import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing');
await connectDB();
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));
