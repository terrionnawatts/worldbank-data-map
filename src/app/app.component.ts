import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import { WorldMapComponent } from './world-map/world-map.component';
//import { Router } from '@angular/router';


@Component ({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet],
    template: `<router-outlet></router-outlet>`,
})

export class AppComponent {
  //  constructor(private router: Router) {
 // this.router.navigate(['/map']);
}

