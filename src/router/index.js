import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import LecturerView from '../views/LecturerView.vue';
import StudentView from '../views/StudentView.vue';
import AdminView from '../views/AdminView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/lecturer', name: 'lecturer', component: LecturerView },
  { path: '/student', name: 'student', component: StudentView },
  { path: '/admin', name: 'admin', component: AdminView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;


