import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  title:string= "Welcome to Project Arctic";
  color:string = "blue";

  products : any[] = [
    {id:1, name: 'iphone 15', price: 2000, description: 'apple iphone 15', quantity: 5},
    {id:2, name: 'iphone 16', price: 3000, description: 'apple iphone 16', quantity: 8},
    {id:3, name: 'iphone 17', price: 4000, description: 'apple iphone 17', quantity: 0}
  ]


  show(){
    alert("Hello World");
  }
  buyProduct(p:number){
  /*  const prod = this.products.find(f => f.id ==id)
    prod.quantity--;

    */
  this.products[p].quantity--;

  }
}
