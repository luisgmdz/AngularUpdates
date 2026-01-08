import { Component } from '@angular/core';
import { routes } from '../../../app.routes';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidemenu',
  imports: [RouterLink, RouterModule],
  templateUrl: './sidemenu.html',
  styleUrl: './sidemenu.scss',
})
export class Sidemenu {
  public menuItems = routes
    .map((route) => route.children ?? [])
    .flat()
    .filter((route) => route && route.path && !route.path.includes(':'))
    .filter((route) => route && route.path);
  
  ngOnInit() {
    console.log(this.menuItems);
  }
}
