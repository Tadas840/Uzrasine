import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { NotesService } from './notes/notes.service';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render add form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.card-header')?.textContent).toContain('Pridėti naują užrašą');
  });

  it('should add, persist and remove a note', () => {
    const service = TestBed.inject(NotesService);
    service.add('Pirkiniai', 'Pienas');
    expect(service.notes().length).toBe(1);
    expect(JSON.parse(localStorage.getItem('notes')!)[0].title).toBe('Pirkiniai');

    service.remove(service.notes()[0].id);
    expect(service.notes().length).toBe(0);
    expect(JSON.parse(localStorage.getItem('notes')!)).toEqual([]);
  });
});
