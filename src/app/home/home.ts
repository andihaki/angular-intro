import { Component } from '@angular/core';

import { HousingLocation } from '../housing-location/housing-location';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
