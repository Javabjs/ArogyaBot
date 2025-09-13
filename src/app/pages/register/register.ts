import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  username: string = '';
  email: string = '';
  phone: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    if (this.username && this.email && this.phone && this.password) {
      this.authService.register({ username: this.username, email: this.email, phoneNumber: this.phone, password: this.password }).subscribe({
        next: res => {
          alert('✅ Account created successfully! You can now log in.');
          this.router.navigate(['/login']);
        },
        error: err => {
          console.error(err);
          alert('⚠️ Registration failed. Email may already exist.');
        }
      });
    } else {
      alert('⚠️ Please fill in all fields.');
    }
  }
}
