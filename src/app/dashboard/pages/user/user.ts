import { JsonPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Drivers } from '@interfaces/req-response';
import { DriverService } from '@services/driverService';
import { Title } from '@shared/title/title';
import { switchMap, map } from 'rxjs';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [Title, JsonPipe],
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export default class User {

  private route = inject(ActivatedRoute);
  private driverService = inject(DriverService);

  // public driver = signal<Drivers | null>(null);
  public driver = toSignal(
    this.route.params.pipe(
      switchMap(({ id }) => this.driverService.getDriverById(id)),
      map((drivers: Drivers[]) => drivers && drivers.length > 0 ? drivers[0] : null)
    ),
    { initialValue: null as Drivers | null }
  );

  public titleLabel = computed(() => {
    if (this.driver()) {
      return `Driver details - ${this.driver()?.full_name}`;
    }
    return 'Loading driver details...';
  });
  
  constructor() {
    /* this.route.params.subscribe((params) => {
      console.log(params);
    }); */

    console.log('*', this.driver);
  }

  
}
