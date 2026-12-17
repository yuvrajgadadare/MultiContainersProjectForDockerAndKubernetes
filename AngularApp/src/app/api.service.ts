import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from './environment';
@Injectable()
export class ApiService{

    constructor(private http:HttpClient){

    }
    getData() {
  return this.http.get(`${environment.apiUrl}/api/courses`);
}
}