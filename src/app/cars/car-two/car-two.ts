import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-car-two',
  templateUrl: './car-two.html'
})
export class CarTwoComponent {
  @Input() car: any;
}