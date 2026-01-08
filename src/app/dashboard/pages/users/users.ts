import { Component, inject } from '@angular/core';
import { DriverService } from '@services/driverService';
import { Title } from '@shared/title/title';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-users',
  imports: [Title, RouterLink],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export default class Users {

  public driverService = inject(DriverService);



}
