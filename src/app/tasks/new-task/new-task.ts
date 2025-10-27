import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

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
  @Output() cancel = new EventEmitter<void>();
  @Output() add = new EventEmitter<NewTaskData>();

  inputTitle: string = '';
  inputSummary: string = '';
  inputDate: string = '';

  onSubmit() {
    this.add.emit({
      title: this.inputTitle,
      summary: this.inputSummary,
      date: this.inputDate
    });
  }

  onCancel() {
    this.cancel.emit();
  }
}
