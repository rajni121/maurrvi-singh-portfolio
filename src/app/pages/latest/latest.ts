import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-latest',
  imports: [RouterLink, RevealOnScrollDirective],
  templateUrl: './latest.html',
  styleUrl: './latest.css',
})
export class Latest {}
