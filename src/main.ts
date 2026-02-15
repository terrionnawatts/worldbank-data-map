import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

//import { WorldMapComponent } from './app/world-map/world-map.component';


bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));
