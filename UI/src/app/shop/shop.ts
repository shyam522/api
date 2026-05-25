import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { product } from '../data-type';
import { Service } from '../sellerservice/service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-shop',
  imports: [FormsModule,CommonModule],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop  implements OnInit{
productdata: undefined | product
  rou = inject(ActivatedRoute)
http=inject(Service)
cd=inject(ChangeDetectorRef)
ngOnInit(): void {
   let productid = this.rou.snapshot.paramMap.get('id')

    productid && this.http.getproduct(productid).subscribe((data) => {

      this.productdata = data
        console.log(data)
 this.cd.detectChanges();
    })
  

}
  submit(data: product) {
    if (this.productdata) {
      data._id = this.productdata._id;
      console.log(data)
    }
 this.http.update(data).subscribe((result) => {
   if (result) {
    console.log(result,"yes")
      }
      console.log(result,"no")
    });

}

}
