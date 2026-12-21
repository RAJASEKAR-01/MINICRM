import 'dotenv/config';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import connectDB from '../src/config/db.js';
import User from '../src/models/User.js';
import Company from '../src/models/Company.js';
import Lead from '../src/models/Lead.js';
import Task from '../src/models/Task.js';

if (process.env.NODE_ENV === 'production') throw new Error('Seeding is disabled in production');
await connectDB();
// "npm run seed -- --reset" wipes the database first
if (process.argv.includes('--reset')) await mongoose.connection.dropDatabase();
if (await User.exists({})) {
  console.log('Database already has data. Nothing changed.');
} else {
  const workspace = new mongoose.Types.ObjectId(); // the demo users are one team
  const password = await bcrypt.hash('Password@123', 10);
  const users = await User.create(['John', 'Priya', 'Arun'].map(name => ({ workspace, name, email: `${name.toLowerCase()}@crm.com`, password })));
  const companies = await Company.create([
    { workspace, name: 'ABC Corp', industry: 'IT', location: 'Chennai' },
    { workspace, name: 'Kovai Textiles', industry: 'Textiles', location: 'Coimbatore' },
    { workspace, name: 'Nila Foods', industry: 'Food', location: 'Madurai' },
  ]);
  const names = ['Ravi', 'Meena', 'Karthik', 'Divya', 'Suresh', 'Anitha', 'Vijay', 'Lakshmi'];
  const leads = await Lead.create(names.map((name, i) => ({
    workspace, name, email: `${name.toLowerCase()}@mail.com`, phone: `900000000${i}`,
    status: ['New', 'Contacted', 'Lost'][i % 3], assignedTo: users[i % 3]._id, company: companies[i % 3]._id,
  })));
  const today = new Date().toLocaleDateString('en-CA');
  await Task.create(['Call', 'Send quote', 'Follow up', 'Demo', 'Email brochure'].map((title, i) => ({
    workspace, title, lead: leads[i]._id, assignedTo: users[i % 3]._id, dueDate: today, status: i === 4 ? 'Completed' : 'Pending',
  })));
  console.log('Demo data added. Password for all users: Password@123');
}
await mongoose.disconnect();
