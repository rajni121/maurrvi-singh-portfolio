import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-behind-the-lens',
  standalone: true,
  imports: [RouterLink, RevealOnScrollDirective],
  templateUrl: './behind-the-lens.html',
  styleUrl: './behind-the-lens.css',
})
export class BehindTheLens {}
