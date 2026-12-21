import dns from 'node:dns';
import mongoose from 'mongoose';

// Some networks fail to resolve Atlas addresses with their default DNS
dns.setServers(['8.8.8.8', '1.1.1.1']);

export default () => mongoose.connect(process.env.MONGODB_URI);
