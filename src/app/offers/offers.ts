import { Component } from '@angular/core';

@Component({
  selector: 'app-offers',
  standalone: false,
  templateUrl: './offers.html',
  styleUrl: './offers.css'
})
export class Offers {
  offers = [
    {
      name: 'Paneer Butter Masala',
      price: 249,
      discount: '20% OFF',
      image: 'https://static.toiimg.com/photo/53096885.cms',
      phone: '+919876543210'
    },
    {
      name: 'Chicken Biryani',
      price: 299,
      discount: '15% OFF',
      image: 'https://static.toiimg.com/photo/75149187.cms',
      phone: '+919812345678'
    },
    {
      name: 'Margherita Pizza',
      price: 199,
      discount: '25% OFF',
      image: 'https://images.dominos.co.in/new_margherita.jpg',
      phone: '+919876112233'
    }
  ];

  callToOrder(phone: string) {
    window.location.href = `tel:${phone}`;
  }
}
