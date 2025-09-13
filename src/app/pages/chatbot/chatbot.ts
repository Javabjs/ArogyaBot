import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './chatbot.html',
  styleUrls: ['./chatbot.css']
})
export class ChatbotComponent {
  userMessage = '';
  loading = false;

  // ✅ Start with a default bot greeting
  messages: { sender: 'user' | 'bot', text: string }[] = [
    { sender: 'bot', text: 'How can I help you?' }
  ];

  constructor(private http: HttpClient) {}

  sendMessage() {
    const message = this.userMessage.trim();
    if (!message) return;

    // Add user's message
    this.messages.push({ sender: 'user', text: message });
    this.loading = true;

    // Call FastAPI backend (port 8000)
    this.http.post<any>('http://localhost:8000/chat', { text: message }).subscribe({
      next: (res) => {
        // ✅ Extract reply.answer from backend response
        const botReply = res?.reply?.answer || '🤖 Sorry, I don’t know that yet.';
        this.messages.push({ sender: 'bot', text: botReply });
        this.loading = false;
        this.scrollToBottom();
      },
      error: (err) => {
        console.error('Chatbot error:', err);
        this.messages.push({ sender: 'bot', text: '❌ Error connecting to chatbot.' });
        this.loading = false;
        this.scrollToBottom();
      }
    });

    this.userMessage = '';
  }

  // ✅ Scroll chat box to bottom
  scrollToBottom() {
    setTimeout(() => {
      const chatBox = document.querySelector('.chat-box');
      if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    }, 100);
  }
}
