import { Component } from '@angular/core';
import {WorldComponent} from "./World/world.component";
import {GetCountryDataService} from "./get-country-data.service";

@Component({
  imports: [WorldComponent],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.component.css',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'World Map';
  constructor(private countryService: GetCountryDataService) {}

  // getCountryDetails(event:any) {
  //   this.countryService.getCountryInformation(event.click).subscribe(data => {
  //   });
  // }
}
