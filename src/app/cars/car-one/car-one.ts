import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-car-one',
  templateUrl: './car-one.html'
})
export class CarOneComponent {
  @Input() car: any;
}