import { Component } from '@angular/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { Todo } from './Todo';
import { AlertService } from './alerts.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  todos : Todo[] = [];
  newTodo : string;

  constructor(private alertService: AlertService) { }

  saveTodo(){
    if (this.newTodo) {
      let todo = new Todo();
      todo.name = this.newTodo;
      todo.isDone = false;
      this.todos.push(todo);
      this.newTodo = "";
    }
  }

  done(id: number){
    this.todos[id].isDone = !this.todos[id].isDone;
  }

  remove(id: number){
    if (this.todos[id].isDone) {
      this.todos = this.todos.filter((x, i) => i !== id)
    }
  }

}
