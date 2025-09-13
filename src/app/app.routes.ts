import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';  // ✅ add this
import { AboutComponent } from './pages/about/about';
import { ContactComponent } from './pages/contact/contact';
import { ChatbotComponent } from './pages/chatbot/chatbot';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // default redirect to home
  { path: 'home', component: HomeComponent },
  { path: 'login', component: Login },
  { path: 'register', component: Register},   // ✅ new route
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'chatbot', component: ChatbotComponent },
  { path: '**', redirectTo: '/home' } // wildcard route for unknown paths
];
