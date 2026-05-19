import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-client',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './client.html',
  styleUrl: './client.css'
})
export class ClientComponent {

  client = {
    name: '',
    email: '',
    address: '',
    password: ''
  };

  constructor(private http: HttpClient) {}

  registerClient() {

    console.log(this.client);

    this.http.post(
      'http://localhost:3000/clients',
      this.client
    ).subscribe({

      next: (res: any) => {
         console.log(res);
        alert(res.message);
      },

      error: (err) => {
        console.log(err);
        alert('Error inserting data');
      }

    });

  }
}