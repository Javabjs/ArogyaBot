import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // ✅ This makes Angular provide the service globally
})

export class ChatbotService {
  private backendUrl = 'http://localhost:8080/api/v2/chat'; // Spring Boot
  private fastApiUrl = 'http://localhost:8000/chat'; // FastAPI ML bot

  constructor(public http: HttpClient) {}

  // Call FastAPI chatbot
  sendMessage(message: string): Observable<any> {
    return this.http.post<any>(this.fastApiUrl, { text: message });
  }

  // Save chat into Spring Boot
  saveChat(userId: string, userMessage: string, botResponse: string): Observable<any> {
    return this.http.post<any>(`${this.backendUrl}/save`, {
      userId,
      userMessage,
      botResponse
    });
  }

  // Load chat history
  getHistory(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.backendUrl}/history/${userId}`);
  }
}
