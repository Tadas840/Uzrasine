import { Component } from '@angular/core';
import { NotesAdd } from './components/notes-add/notes-add';
import { NotesList } from './components/notes-list/notes-list';

@Component({
  imports: [NotesAdd, NotesList],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
