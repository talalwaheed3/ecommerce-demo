import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { IProduct } from "src/app/shared/interfaces/product.interface";

@Injectable({
  providedIn: 'root'
})

export class ProductService {
  url: string = 'http://localhost:3000/products'

  constructor(private httpClient: HttpClient) {}

  getAllProducts(){
    return this.httpClient.get<IProduct>(`${this.url}/getAllProducts`);
  }

  getProductById(productId: string){
    return this.httpClient.get<IProduct>(`${this.url}/getProduct/${productId}`);
  }

  updateProductQuantityById(product: IProduct){
    return this.httpClient.put<IProduct>(`${this.url}/updateProduct/${product._id}`, product)
  }

  deleteProduct(productId: string){
    return this.httpClient.delete<IProduct>(`${this.url}/deleteProduct/${productId}`)
  }

}
