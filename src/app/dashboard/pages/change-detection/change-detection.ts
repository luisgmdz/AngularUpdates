import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, signal } from '@angular/core';
import { Title } from '../../shared/title/title';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-change-detection',
  imports: [Title, JsonPipe],
  templateUrl: './change-detection.html',
  styleUrl: './change-detection.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ChangeDetection { 

  public currentFramework = computed(() =>
    `Change detection - ${this.frameworkAsSignal().name}`
  );

  public frameworkAsSignal = signal({
    name: 'Angular',
    releaseData: 2016
  });

  public frameworkAsProperty = {
    name: 'Angular',
    releaseData: 2016
  };

  constructor(private cdr: ChangeDetectorRef) {
    setTimeout(() => {
      this.frameworkAsSignal.update(value => ({
        ...value,
        name: 'React'
      }));
      console.log('Hechoooo');
    }, 3000);
  }

}

