import { Injectable, signal } from '@angular/core';
import { Note } from './note';

const STORAGE_KEY = 'notes';

@Injectable({ providedIn: 'root' })
export class NotesService {
  private readonly _notes = signal<Note[]>(this.load());
  readonly notes = this._notes.asReadonly();

  add(title: string, text: string): void {
    const note: Note = {
      id: Date.now(),
      title: title.trim(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    this._notes.update((notes) => [note, ...notes]);
    this.save();
  }

  remove(id: number): void {
    this._notes.update((notes) => notes.filter((n) => n.id !== id));
    this.save();
  }

  private load(): Note[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Note[]) : [];
    } catch {
      return [];
    }
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this._notes()));
  }
}
