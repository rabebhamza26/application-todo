import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { TodoListComponent } from './components/todo-list/todo-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
   
    TodoListComponent,RouterOutlet,
  ],
  template: `
    <h1 style="text-align:center">📌 Application Todo</h1>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .container { max-width: 700px; margin: 0 auto; padding: 20px; }
    h1 { text-align: center; margin-bottom: 20px; }
  `]
})
export class AppComponent {
  title = 'frontendapp';
    refreshList() {}

}
