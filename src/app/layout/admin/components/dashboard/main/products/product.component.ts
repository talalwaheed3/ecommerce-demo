import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IProduct } from 'src/app/shared/interfaces/product.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product.component.html',
})
export class ProductComponent {
  products!: IProduct[];
  url: string = 'http://localhost:3000/product';
  layout: any = 'list';
  visible: boolean = false;
  actionMessage: string = '';
  product!: IProduct;
  productForm!: FormGroup;
  imagePath: string | ArrayBuffer | null = null;

  categories = ['Accessories', 'Electronics', 'Clothing', 'Fitness', 'Health', 'Mobile Phones', 'Sports'];

  constructor(private http: HttpClient, private fb: FormBuilder) {
    this.productForm = fb.group({
      _id: '',
      title: ['', Validators.required],
      sm_desc: ['', Validators.required],
      price: ['', Validators.required],
      quantity: ['', Validators.required],
      status: ['', Validators.required],
      category: ['', Validators.required],
      img: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.getAllProducts();
  }

  addProduct() {
    
    console.log('product to add is:', this.productForm.value);
    if (this.actionMessage === 'Update Product') {
      alert('in updateProduct');
      this.productForm.patchValue({
        status: this.getInventoryStatus(),
      });
      this.http.put<IProduct>(`${this.url}/updateProduct/${this.productForm.get('_id')?.value}`, this.productForm.value).subscribe(_ => {
        this.getAllProducts();
      })
    } else {
      this.productForm.patchValue({
      status: this.getInventoryStatus(),
    });

      this.http
      .post<IProduct>(`${this.url}/createNewProduct`, this.productForm.value)
      .subscribe((_)=>{
        this.getAllProducts();
      });
    }
    this.visible = false;
  }

  onDeleteProduct(productId: string | undefined){
    if(!productId){
      alert("Invalid productId")
      return 
    }
    this.http.delete(`${this.url}/deleteProduct/${productId}`).subscribe(res => {
      alert(`Product with id: ${productId}, deleted successfully. res is: ${res}`)
      this.getAllProducts();
    })
  }

  onUpdateProduct(product: IProduct, msg: string){
    console.log('here in onUpdateProduct')
    this.productForm.patchValue({
      status: this.getInventoryStatus()
    })
    console.log('productForm.value is:', this.productForm.value)
    this.productForm.setValue({
      _id: product._id,
      img:  product.img,
      price: product.price,
      status: product.status,
      quantity: product.quantity,
      sm_desc:  product.sm_desc,
      category:  product.category,
      title: product.title
    })
    this.visible = true;
    this.actionMessage = msg;
  }

  getInventoryStatus() {
    const count = this.productForm.get('quantity')?.value;

    if (count >= 5) {
      return 'INSTOCK';
    } else if (count === 0) {
      return 'OUTOFSTOCK';
    } else {
      return 'LOWSTOCK';
    }
  }

  // get image(){
  //   return this.productForm.get('image')?.value
  // }

  onSelectingImage(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    const _this = this;
    console.log('here in onSelectingImage');
    if (file) {
      console.log('in dile if');
      const reader = new FileReader();
      reader.onload = (e) => {
        _this.imagePath = e.target?.result as string | ArrayBuffer;
        console.log('image is:', this.imagePath);
        this.productForm.patchValue({
          image: this.imagePath,
        })
      };
      reader.readAsDataURL(file);
      
    }

  }

  resetProductForm() {
    this.productForm.reset();
    this.visible = false;
  }
  getAllProducts() {
    return this.http
      .get<{ status: string, message: string, products: IProduct[] }>(`${this.url}/getAllProducts`, { observe: 'response' })
      .subscribe((res) => {
        this.products = res.body?.products || [];
        console.log('products are:', this.products);
      });
  }

  getSeverity(product: IProduct): any {
    switch (product.status) {
      case 'INSTOCK':
        return 'success';

      case 'LOWSTOCK':
        return 'warning';

      case 'OUTOFSTOCK':
        return 'danger';

      default:
        return null;
    }
  }

  showDialog(msg: string) {
    this.resetProductForm();
    this.actionMessage = msg;
    this.visible = true;
  }
}
