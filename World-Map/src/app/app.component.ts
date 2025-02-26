import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {WorldComponent} from "./World/world.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, WorldComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'World-Map';
}
