import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ChatbotComponent } from './chatbot/chatbot.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, ChatbotComponent],
  template: `<app-chatbot></app-chatbot>`,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'chatbot-app';
}