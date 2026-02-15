import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-car-zero',
  templateUrl: './car-zero.html',
  styleUrls: ['./car-zero.css']
})
export class CarZeroComponent {
  // Esta variable recibirá la información del coche
  @Input() car: any; 
}