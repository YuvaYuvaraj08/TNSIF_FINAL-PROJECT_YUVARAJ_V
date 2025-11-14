import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Shopping Mall Management';
  users = [
    { id: 1, username: 'JohnDoe', email: 'john.doe@example.com', role: 'Admin' },
    { id: 2, username: 'JaneSmith', email: 'jane.smith@example.com', role: 'User' },
    { id: 3, username: 'MikeRoss', email: 'mike.ross@example.com', role: 'Manager' }
  ];
}
