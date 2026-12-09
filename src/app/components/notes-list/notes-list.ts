import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NotesService } from '../../notes/notes.service';

@Component({
  imports: [DatePipe],
  selector: 'app-notes-list',
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.css',
})
export class NotesList {
  protected readonly notesService = inject(NotesService);

  public deleteNote(id: number): void {
    this.notesService.remove(id);
  }
}
