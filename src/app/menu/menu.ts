import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
foods = [
    {
      name: 'Cheese Pizza',
      description: 'Delicious cheesy pizza with fresh toppings.',
      price: 299,
      image: 'https://images.unsplash.com/photo-1601924638867-3ec4a2b6da1d'
    },
    {
      name: 'Veg Burger',
      description: 'Crispy veggie patty with fresh lettuce and sauce.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349'
    },
    {
      name: 'Pasta Alfredo',
      description: 'Creamy white sauce pasta with herbs.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1603133872878-684f16f5f6b5'
    }
  ];

  selectFood(food: any) {
    alert(`You selected: ${food.name}`);
  }
}
