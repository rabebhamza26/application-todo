import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'] // petit typo corrigé
})
export class TodoListComponent implements OnInit {
  todos: any[] = [];
  newTodo: any = {
    title: '',
    description: '',
    priority: 'low',
    dueDate: null,
    tags: []
  };
  editMode: boolean = false;
  editId: string | null = null;

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getAll().subscribe({
      next: (res: any) => this.todos = res,
      error: err => console.log(err)
    });
  }

  addOrUpdateTodo() {
    if (!this.newTodo.title.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Le titre est obligatoire',
        timer: 2000,
        showConfirmButton: false
      });
      return;
    }

    if (this.editMode && this.editId) {
      // Modifier la tâche
      this.todoService.update(this.editId, this.newTodo).subscribe({
        next: () => {
          this.resetForm();
          this.loadTodos();
          Swal.fire({
            icon: 'success',
            title: 'Tâche modifiée avec succès',
            timer: 2000,
            showConfirmButton: false
          });
        },
        error: err => console.log(err)
      });
    } else {
      // Ajouter une nouvelle tâche
      this.todoService.create(this.newTodo).subscribe({
        next: () => {
          this.resetForm();
          this.loadTodos();
          Swal.fire({
            icon: 'success',
            title: 'Tâche ajoutée avec succès',
            timer: 2000,
            showConfirmButton: false
          });
        },
        error: err => console.log(err)
      });
    }
  }

  editTodo(todo: any) {
    this.editMode = true;
    this.editId = todo.id;
    this.newTodo = {
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      dueDate: todo.dueDate,
      tags: todo.tags
    };
  }

  deleteTodo(id: string) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette action est irréversible !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.todoService.delete(id).subscribe({
          next: () => {
            this.loadTodos();
            Swal.fire({
              icon: 'success',
              title: 'Tâche supprimée',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: err => console.log(err)
        });
      }
    });
  }

  toggleCompleted(todo: any) {
    this.todoService.update(todo.id, { completed: !todo.completed }).subscribe({
      next: () => {
        this.loadTodos();
        Swal.fire({
          icon: 'success',
          title: todo.completed ? 'Tâche marquée comme non terminée' : 'Tâche terminée',
          timer: 1500,
          showConfirmButton: false
        });
      },
      error: err => console.log(err)
    });
  }

  resetForm() {
    this.editMode = false;
    this.editId = null;
    this.newTodo = { title: '', description: '', priority: 'low', dueDate: null, tags: [] };
  }
}