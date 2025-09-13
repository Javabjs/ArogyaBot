import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.html',
  styleUrls: ['./faq.css']
})
export class FaqComponent {
  faqs = [
    {
      question: "What services do you offer?",
      answer: "We offer web development, mobile app development, cloud solutions, and consulting services.",
      open: false
    },
    {
      question: "How can I contact support?",
      answer: "You can reach out to us via the contact page or email us at support@company.com.",
      open: false
    },
    {
      question: "What is your refund policy?",
      answer: "We offer a 30-day refund policy on most of our services. Please check terms and conditions for details.",
      open: false
    },
    {
      question: "Do you provide custom software solutions?",
      answer: "Yes, we tailor software solutions to your specific business needs.",
      open: false
    },
    {
      question: "What technologies do you specialize in?",
      answer: "Our expertise includes Angular, React, Node.js, Python, Java, and cloud platforms like AWS and Azure.",
      open: false
    }
  ];

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
