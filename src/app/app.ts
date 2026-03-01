import { Component } from '@angular/core';
import { Product } from './model/productsModel';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrls: ['./app.scss']
})
export class App {


  products: Product[] = [];



  deleteProduct(index: number) {
    this.products.splice(index, 1);
     
  }

  agregar(product: Product) {
    this.products.push(product);
    
  }



  
 

}
