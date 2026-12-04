import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly currentYear = new Date().getFullYear();
  readonly instagramUrl = 'https://www.instagram.com/maurrvisingh6?igsi=MWl4d25qZDJzMGcxaQ==';
  readonly emailAddress = 'vishakhaasingh24@gmail.com';
  copiedEmail = false;

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.emailAddress).then(() => {
        this.copiedEmail = true;
        setTimeout(() => {
          this.copiedEmail = false;
        }, 2500);
      });
    }
  }
}
