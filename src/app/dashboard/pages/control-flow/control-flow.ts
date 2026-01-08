import { Component, signal } from '@angular/core';
import { Title } from '../../shared/title/title';

type Grade = 'A' | 'B' | 'C' | 'D' | 'F';

@Component({
  selector: 'app-control-flow',
  imports: [Title],
  templateUrl: './control-flow.html',
  styleUrls: ['./control-flow.scss'],
})
export default class ControlFlow {
  public showContent = signal(false);
  public grade = signal<Grade>('A');
  public frameworks = signal(['Angular', 'Vue', 'React', 'Svelte', 'Qwik']);
  public frameworks2 = signal([]);
  // public frameworks2 = signal(['Angular', 'Vue', 'React', 'Svelte', 'Qwik']);

  toggleContent() {
    // this.showContent.set(!this.showContent());
    this.showContent.update(value => !value);
  }
  setGrade(grade: Grade) {
    this.grade.set(grade);
  }
}
