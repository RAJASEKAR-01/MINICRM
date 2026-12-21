import { Router } from 'express';
import auth from '../middleware/auth.js';
import * as user from '../controllers/authController.js';
import * as lead from '../controllers/leadController.js';
import * as company from '../controllers/companyController.js';
import * as task from '../controllers/taskController.js';
import { stats } from '../controllers/dashboardController.js';

const r = Router();
r.post('/auth/login', user.login);
r.post('/auth/register', user.register);
r.use(auth); // everything below needs a valid token
r.get('/auth/me', user.me);
r.get('/users', user.listUsers);
r.route('/leads').get(lead.list).post(lead.create);
r.route('/leads/:id').get(lead.getOne).put(lead.update).delete(lead.remove);
r.patch('/leads/:id/status', lead.updateStatus);
r.route('/companies').get(company.list).post(company.create);
r.get('/companies/:id', company.getOne);
r.get('/companies/:id/leads', company.leads);
r.route('/tasks').get(task.list).post(task.create);
r.patch('/tasks/:id/status', task.updateStatus);
r.get('/dashboard/stats', stats);
export default r;
