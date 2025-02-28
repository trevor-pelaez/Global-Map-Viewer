import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'



@Injectable({
  providedIn: 'root'
})
export class GetCountryDataService {


  constructor(private http: HttpClient) { }



  async getCountryInformation(countryId: string): Promise<any> {
    const apiUrl = `https:///api.worldbank.org/v2/country/${countryId}?format=json`;
    return await this.http.get(apiUrl).toPromise();

  }

}
