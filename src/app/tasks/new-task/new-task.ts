import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';

export type NewTaskData = {
  title: string;
  summary: string;
  date: string;
}

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css'
})
export class NewTask {
  inputTitle: string = '';
  inputSummary: string = '';
  inputDate: string = '';

  @Input({ required: true }) userId!: string;
  @Output() close = new EventEmitter<void>();

  private tasksService = inject(TasksService);

  onSubmit() {
    this.tasksService.addTask({
      title: this.inputTitle,
      summary: this.inputSummary,
      date: this.inputDate
    }, this.userId);

    this.close.emit()
  }

  onCancel() {
    this.close.emit();
  }
}
