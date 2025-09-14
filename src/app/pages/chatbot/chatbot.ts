import { Component, OnInit } from '@angular/core';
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
export class Chatbot implements OnInit {
  userMessage = '';
  loading = false;

  chatSessions: { title: string, messages: { sender: 'user' | 'bot', text: string }[] }[] = [];
  activeSessionIndex = 0;
  private storageKey = 'chatState';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadFromStorage();
  }

  get messages() {
    if (!this.chatSessions || this.chatSessions.length === 0) {
      this.resetToDefaultSession();
    }
    if (this.activeSessionIndex < 0 || this.activeSessionIndex >= this.chatSessions.length) {
      this.activeSessionIndex = Math.max(0, this.chatSessions.length - 1);
    }
    return this.chatSessions[this.activeSessionIndex].messages;
  }

  sendMessage() {
    const message = this.userMessage.trim();
    if (!message) return;

    this.messages.push({ sender: 'user', text: message });
    this.loading = true;
    this.saveToStorage();

    this.http.post<any>('http://localhost:8000/chat', { text: message }).subscribe({
      next: (res) => {
        const botReply = res?.reply?.answer || '🤖 Sorry, I don’t know that yet.';
        this.messages.push({ sender: 'bot', text: botReply });
        this.loading = false;
        this.scrollToBottom();
        this.saveToStorage();
      },
      error: (err) => {
        console.error('Chatbot error:', err);
        this.messages.push({ sender: 'bot', text: '❌ Error connecting to chatbot.' });
        this.loading = false;
        this.scrollToBottom();
        this.saveToStorage();
      }
    });

    this.userMessage = '';
  }

  scrollToBottom() {
    setTimeout(() => {
      const chatBox = document.querySelector('.chat-box');
      if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    }, 100);
  }

  newSession() {
    const newIndex = this.chatSessions.length + 1;
    this.chatSessions.push({
      title: `Chat ${newIndex}`,
      messages: [{ sender: 'bot', text: 'How can I help you?' }]
    });
    this.activeSessionIndex = this.chatSessions.length - 1;
    this.saveToStorage();
  }

  loadSession(index: number) {
    if (index < 0 || index >= this.chatSessions.length) return;
    this.activeSessionIndex = index;
    this.saveToStorage();
  }

  deleteSession(index: number) {
    if (index < 0 || index >= this.chatSessions.length) return;

    this.chatSessions.splice(index, 1);

    if (this.chatSessions.length === 0) {
      this.resetToDefaultSession();
    } else {
      if (this.activeSessionIndex === index) {
        this.activeSessionIndex = Math.max(0, index - 1);
      } else if (this.activeSessionIndex > index) {
        this.activeSessionIndex--;
      }
    }

    this.renumberChats();
    this.saveToStorage();
  }

  private resetToDefaultSession() {
    this.chatSessions = [
      { title: 'Chat 1', messages: [{ sender: 'bot', text: 'How can I help you?' }] }
    ];
    this.activeSessionIndex = 0;
    this.saveToStorage();
  }

  private renumberChats() {
    this.chatSessions.forEach((session, i) => {
      session.title = `Chat ${i + 1}`;
    });
  }

  saveToStorage() {
    const payload = {
      chatSessions: this.chatSessions,
      activeSessionIndex: this.activeSessionIndex
    };
    localStorage.setItem(this.storageKey, JSON.stringify(payload));
  }

  private loadFromStorage() {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      this.resetToDefaultSession();
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      this.chatSessions = parsed.chatSessions || [];
      this.activeSessionIndex = parsed.activeSessionIndex ?? 0;

      if (!this.chatSessions || this.chatSessions.length === 0) {
        this.resetToDefaultSession();
      }
      if (this.activeSessionIndex < 0 || this.activeSessionIndex >= this.chatSessions.length) {
        this.activeSessionIndex = 0;
      }

      this.renumberChats();
    } catch (e) {
      console.error('Failed to parse chat state from storage, resetting to default.', e);
      this.resetToDefaultSession();
    }
  }
}
