import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  material: string;
  price: string;
  image: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  cartCount = 0;

  products: Product[] = [
    { 
      id: 1, 
      name: 'Signature Solitaire Ring', 
      material: '18k Yellow Gold', 
      price: '48,500', 
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 2, 
      name: 'Emerald Drop Pendant', 
      material: '18k White Gold', 
      price: '62,000', 
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 3, 
      name: 'Minimalist Gold Hoops', 
      material: '14k Solid Gold', 
      price: '24,500', 
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 4, 
      name: 'Tennis Diamond Bracelet', 
      material: 'Platinum & VVS Stones', 
      price: '1,15,000', 
      image: 'https://images.unsplash.com/photo-1611591475102-468ae7013864?auto=format&fit=crop&w=600&q=80' 
    }
  ];

  addToCart(): void {
    this.cartCount++;
  }
}