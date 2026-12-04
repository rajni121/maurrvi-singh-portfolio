import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-about',
  imports: [RouterLink, RevealOnScrollDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
