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

  data:any;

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
      this.countryService.getCountryInformation(event.target.id).subscribe(response =>{ this.data = response[1][0]});
      this.countryId = this.data.name;
      this.countryIncome = this.data.incomeLevel.value;
      this.countryCapital = this.data.capitalCity;
      this.countryLongitude = this.data.longitude;
      this.countryLatitude = this.data.latitude;
      this.countryRegion = this.data.region.value;
    }
  }
}
