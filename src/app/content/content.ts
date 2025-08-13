import { Component } from '@angular/core';

@Component({
  selector: 'app-content',
  standalone: false,
  templateUrl: './content.html',
  styleUrl: './content.css'
})
export class Content {
 mustTryDishes = [
    { name: 'Paneer Butter Masala', desc: 'Rich, creamy, and full of flavor', image: 'assets/paneer.jpg' },
    { name: 'Chicken Biryani', desc: 'Aromatic rice with tender chicken pieces', image: 'assets/biryani.jpg' },
    { name: 'Mutton Rogan Josh', desc: 'Kashmiri style slow-cooked mutton curry', image: 'assets/mutton.jpg' },
  ];

  customerReviews = [
    { name: 'Anita Sharma', rating: 5, text: 'The food is always fresh and tasty. Highly recommended!' },
    { name: 'Rajesh Verma', rating: 4.5, text: 'Great service and delicious food every time.' },
    { name: 'Sneha Patel', rating: 5, text: 'My go-to place for ordering biryani. Absolutely love it!' }
  ];

  storeManagerPhone = '+919876543210';

  callManager() {
    window.location.href = `tel:${this.storeManagerPhone}`;
  }

}
