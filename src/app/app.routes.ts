import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { About } from './pages/about/about';   
import { Contact } from './pages/contact/contact';
import { Chatbot } from './pages/chatbot/chatbot';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, 
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'about', component: About },        
  { path: 'contact', component: Contact },
  { path: 'chatbot', component: Chatbot}, 
  { path: '**', redirectTo: '/home' }
];
