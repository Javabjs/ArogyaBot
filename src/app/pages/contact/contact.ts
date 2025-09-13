import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  name = '';
  email = '';
  mobile = '';
  message = '';
  submitted = false;

  // Check if name is "aswini" case-insensitive
  isNameValid(): boolean {
    return this.name.trim().toLowerCase() === 'aswini';
  }

  // Check if mobile is exactly 10 digits
  isMobileValid(): boolean {
    const regex = /^\d{10}$/;
    return regex.test(this.mobile);
  }

  // Form is valid only if name and mobile valid, email and message non-empty
  formValid(): boolean {
    return this.isNameValid() &&
           this.isMobileValid() &&
           this.email.trim().length > 0 &&
           this.message.trim().length > 0;
  }

  onSubmit() {
    if (this.formValid()) {
      this.submitted = true;
      console.log('Form Submitted:', {
        name: this.name,
        email: this.email,
        mobile: this.mobile,
        message: this.message
      });
    }
  }
}
