import express from 'express';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';
import * as h from '../controllers/handlers.js';
import gamesStandbyRouter from './gamesStandby.js';

const router = express.Router();

// Auth
router.post('/auth/signup', h.signUp);
router.post('/auth/signin', h.signIn);
router.get('/auth/session-status', verifyToken, (req, res) => res.json({ active: true }));

// Users & Ranking (usuário simples sem foto)
router.get('/users', verifyToken, verifyAdmin, h.getAllUsers);
router.get('/ranking', verifyToken, h.getStudentRanking);
router.get('/users/:id', verifyToken, h.getUserById);
router.post('/users', verifyToken, verifyAdmin, h.createUser);
router.put('/users/:id', verifyToken, h.updateUser);
router.delete('/users/:id', verifyToken, verifyAdmin, h.deleteUser);

// Plans
router.get('/plans', h.getAllPlans);
router.post('/plans', verifyToken, verifyAdmin, h.createPlan);
router.put('/plans/:id', verifyToken, verifyAdmin, h.updatePlan);
router.delete('/plans/:id', verifyToken, verifyAdmin, h.deletePlan);

// Exercises
router.get('/exercises', verifyToken, h.getExercises);
router.post('/exercises', verifyToken, verifyAdmin, h.createExercise);
router.post('/exercises/import', verifyToken, verifyAdmin, h.importExercises);
router.post('/exercises/check', verifyToken, h.checkExerciseAnswer);
router.patch('/exercises/:id', verifyToken, verifyAdmin, h.updateExercise);
router.delete('/exercises/:id', verifyToken, verifyAdmin, h.deleteExercise);
router.delete('/exercises-all', verifyToken, verifyAdmin, h.deleteAllExercises);

// Enrollments
router.get('/enrollments', verifyToken, verifyAdmin, h.getAllEnrollments);
router.get('/enrollments/user/:userId', verifyToken, h.getEnrollmentsByUser);
router.post('/enrollments', verifyToken, verifyAdmin, h.createEnrollment);
router.put('/enrollments/:id', verifyToken, verifyAdmin, h.updateEnrollment);
router.delete('/enrollments/:userId/:planId', verifyToken, verifyAdmin, h.deleteEnrollment);

// Assignments & Student Progress
router.post('/assignments', verifyToken, verifyAdmin, h.assignExercise);
router.post('/assignments/assign-all', verifyToken, verifyAdmin, h.assignAllToStudent);
router.get('/progress/:userId', verifyToken, h.getStudentProgress);
router.put('/progress/status', verifyToken, h.updateExerciseStatus);
router.put('/progress/reset', verifyToken, verifyAdmin, h.resetExerciseStatus);
router.delete('/progress-all', verifyToken, verifyAdmin, h.deleteAllProgress);

// Student Metadata (Certificados, Nivelamento, Slides concluídos e Caderno de Erros no Oracle ATP)
router.get('/student-meta/:userId', verifyToken, h.getStudentMeta);
router.put('/student-meta/:userId', verifyToken, h.saveStudentMeta);

// Attendance
router.get('/attendance', verifyToken, verifyAdmin, h.getAllAttendance);
router.get('/attendance/:userId', verifyToken, h.getAttendanceByUser);
router.post('/attendance', verifyToken, verifyAdmin, h.createAttendance);
router.put('/attendance/:id', verifyToken, verifyAdmin, h.updateAttendance);
router.delete('/attendance/:id', verifyToken, verifyAdmin, h.deleteAttendance);

// Jogos PvP / Co-op / RPG em STANDBY (zero RAM em memória)
router.use(gamesStandbyRouter);

export default router;
