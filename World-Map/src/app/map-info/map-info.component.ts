import {Component, OnInit, Input} from '@angular/core';


@Component({
  selector: 'app-map-info',
  standalone: true,
  imports: [],
  templateUrl: './map-info.component.html',
  styleUrl: './map-info.component.css'
})
export class MapInfoComponent implements OnInit {

  @Input() countryId!: string;
  @Input() countryIncome!: string;
  @Input() countryCapital!: string;
  @Input() countryLongitude!: string;
  @Input() countryLatitude!: string;
  @Input() countryRegion!: string;

  constructor() { }

  ngOnInit(): void { }
}
