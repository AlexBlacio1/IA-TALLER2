import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Message {
  text?: string;
  imageUrl?: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent {
  messages: Message[] = [];
  inputText: string = '';
  imageFile: File | null = null;

  onInputChange(event: any) {
    this.inputText = event.target.value;
  }

  onFileSelected(event: any) {
    if (event.target.files.length > 0) {
  this.imageFile = event.target.files[0];
  const reader = new FileReader();
  reader.onload = (e: any) => {
    this.messages.push({ imageUrl: e.target.result });
  };
  if (this.imageFile) {
    reader.readAsDataURL(this.imageFile);
  }
}
  }

  sendMessage() {
    if (this.inputText.trim() !== '') {
      this.messages.push({ text: this.inputText });
      this.inputText = '';
    }
  }
}
