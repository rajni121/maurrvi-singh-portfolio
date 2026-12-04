import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenu } from './shared/side-menu/side-menu';
import { Footer } from './shared/footer/footer';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideMenu,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
