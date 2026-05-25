import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { product, StudentListResponse, StudentSingleResponse } from '../data-type';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Service {
  private api = "http://localhost:3000/api/students"

  constructor(private http: HttpClient) {}

  // unwrap the Student array from { Student: [...] }
  showProduct() {
    return this.http.get<StudentListResponse>(this.api).pipe(
      map(res => res.Student)
    )
  }

  Product(data: product) {
    return this.http.post(this.api, data, { observe: 'response' })
  }

  deletes(_id: string) {
    return this.http.delete(`${this.api}/${_id}`)
  }

  update(product: product) {
    return this.http.put<product>(`${this.api}/${product._id}`, product)
  }

  // unwrap the single Student from { Student: {...} }
  getproduct(id: string) {
    return this.http.get<StudentSingleResponse>(`${this.api}/${id}`).pipe(
      map(res => res.Student)
    )
  }
}
