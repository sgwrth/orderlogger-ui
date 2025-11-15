import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-log',
  imports: [],
  templateUrl: './log.html',
  styleUrl: './log.css',
})
export class Log {
  backendWsKafkaUrl = process.env['BACKEND_WS_KAFKA'] || "";
  messages = signal<string[]>([]);

  ngOnInit(): void {
    const socket = new WebSocket(this.backendWsKafkaUrl);
    // const socket = new WebSocket('ws://localhost:8081/ws/kafka');

    socket.onopen = () => {
      console.log('connected to websocket');
    };

    socket.onmessage = (event) => {
      this.messages.update(list => [...list, event.data]);
    };

    socket.onerror = (error) => console.error('WebSocket error:', error);
    socket.onclose = () => console.log('WebSocket closed');
  }
}
