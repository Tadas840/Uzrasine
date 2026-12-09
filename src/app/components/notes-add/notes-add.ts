import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../notes/notes.service';

@Component({
  imports: [FormsModule],
  selector: 'app-notes-add',
  templateUrl: './notes-add.html',
})
export class NotesAdd {
  private readonly notesService = inject(NotesService);

  public title = '';
  public text = '';

  public addNote(): void {
    if (!this.title.trim() && !this.text.trim()) {
      return;
    }
    this.notesService.add(this.title, this.text);
    this.title = '';
    this.text = '';
  }
}
