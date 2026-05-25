import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Service } from '../sellerservice/service';
import { product } from '../data-type';


@Component({
  selector: 'app-contact',
  imports: [FormsModule,CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
 addproductmassage:string|undefined
 service=inject(Service)





  submit(data: product){
    console.log(data)

    this.service.Product(data).subscribe((result)=>{
      localStorage.setItem('user', JSON.stringify(result.body))
      if(result.ok){
        console.log(result, "yes")
        this.addproductmassage = "Student successfully Added"
      } else {
        console.log(result, "no")
      }
    })


  }






  
  clic(){
  this.addproductmassage="";
}
}
