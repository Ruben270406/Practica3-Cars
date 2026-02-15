import { Component } from '@angular/core';
import { CARS_MOCK } from './cars/mocks/mockData';
import { CarZeroComponent } from './cars/car-zero/car-zero';
import { CarOneComponent } from './cars/car-one/car-one';
import { CarTwoComponent } from './cars/car-two/car-two';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CarZeroComponent, CarOneComponent, CarTwoComponent]
})
export class AppComponent {
  titulo: string = 'Mock Data Cars'; // Para la interpolación del h1
  misCoches = CARS_MOCK;
}