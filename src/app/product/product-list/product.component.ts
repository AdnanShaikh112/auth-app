import { AfterViewChecked, AfterViewInit, Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

declare var KTMenu: any;

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit, AfterViewChecked  {

  products: any[] = [];
  private menusInitialized = false;

  apiBaseUrl = 'https://localhost:7205';
  imagePath = '';

  constructor(private prodService: ProductService, private router: Router) { }

  ngOnInit(): void {
    this.load();
  }

  ngAfterViewChecked(): void {
    if (!this.menusInitialized && this.products.length) {
      if (typeof KTMenu !== 'undefined') {
        KTMenu.createInstances();
        this.menusInitialized = true;
      }
    }
  }

  load(): void {
    this.menusInitialized = false;

    this.prodService.get().subscribe((res) => {
      this.products = res.map((p: any) => ({
        ...p,
        imagePath: p.imagePath ? this.apiBaseUrl + p.imagePath : ''
      }));
      
    },
      (error) => {
        console.error(error);
      });
  }

  addProduct() {
    this.router.navigate(['/product/add']);
  }

  edit(product: any): void {
    this.router.navigate(['/product/edit', product.productId]);
  }

  remove(id: number): void {

    Swal.fire({
      text: "Are you sure you want to delete this product?",
      icon: "warning",
      showCancelButton: !0,
      buttonsStyling: !1,
      confirmButtonText: "Yes, delete!",
      cancelButtonText: "No, cancel",
      customClass: {
        confirmButton: "btn fw-bold btn-danger",
        cancelButton: "btn fw-bold btn-active-light-primary"
      }
    }).then(result => {
      if (result.isConfirmed) {
        Swal.fire({
          text: "You have deleted this product!.",
          icon: "success",
          buttonsStyling: !1,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-primary"
          }
        })
        this.prodService.delete(id).subscribe(() => this.load());
      }
      else {
        Swal.fire({
          text: "Product was not deleted.",
          icon: "error",
          buttonsStyling: !1,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-primary"
          }
        })
      }
    })

  }
  
}
