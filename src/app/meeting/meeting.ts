import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-meeting',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './meeting.html',
  styleUrl: './meeting.css'
})
export class MeetingComponent {

  meeting = {
    topic: '',
    participants: '',
    startTime: ''
  };

  constructor(private http: HttpClient) {}

  scheduleMeeting() {

    console.log(this.meeting);
     if(!this.meeting.startTime){
     alert("Please select start time");
     return;
  }

    this.http.post(
      'http://localhost:3000/meetings',
      this.meeting
    ).subscribe({

      next: (res: any) => {

        console.log(res);

        alert(res.message);

      },

      error: (err) => {

        console.log(err);

        alert('Error adding meeting');

      }

    });

  }
}