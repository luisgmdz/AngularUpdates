import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Drivers } from '@interfaces/req-response';
import { delay, map } from 'rxjs';

interface State {
  drivers: Drivers[];
  loading: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DriverService {

  private http = inject(HttpClient);

  #state = signal<State>({
    drivers: [],
    loading: true,
  });


  public drivers = computed(() => this.#state().drivers);

  
  constructor() {
    this.http.get<Drivers[]>('https://api.openf1.org/v1/drivers?session_key=9158')
      .pipe(
        delay(1000)
      )
      .subscribe((drivers: Drivers[]) => {
        this.#state.update(state => ({
          drivers: drivers,
          loading: false,
        }));
    });
   }

  getDriverById(id: string) {
    return this.http.get<Drivers[]>(`https://api.openf1.org/v1/drivers?driver_number=${id}&session_key=9158`)
    .pipe(
      delay(1000)
    );
  }
}
