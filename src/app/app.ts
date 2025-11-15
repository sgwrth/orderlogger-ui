import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Log } from './log/log';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Log],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('orderlogger-ui');
}
