import { Component } from '@angular/core';
import { ClientComponent } from './client/client';
import { MeetingComponent } from './meeting/meeting';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ClientComponent, MeetingComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}