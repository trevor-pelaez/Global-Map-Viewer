import {Component, Input, OnInit} from '@angular/core';
import {GetCountryDataService} from "../get-country-data.service";


@Component({
  selector: 'app-world',
  standalone: true,
  imports: [],
  templateUrl: './world.component.html',
  styleUrl: './world.component.css'
})
export class WorldComponent implements OnInit {

  @Input() countryId!: string;
  @Input() countryIncome!: string;
  @Input() countryCapital!: string;
  @Input() countryLongitude!: string;
  @Input() countryLatitude!: string;
  @Input() countryRegion!: string;

  constructor(private countryService: GetCountryDataService) {}

  ngOnInit(): void { }

  getCountryDetails(event:any) {
    if (event.target.tagName === 'path') {
      console.log(event.target);
    }
    this.countryService.getCountryInformation(event.target.id).subscribe(data => {
    });
  }
}
