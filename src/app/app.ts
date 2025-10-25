import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {TechTreeComponent} from './components/tech-tree.component/tech-tree.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TechTreeComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('War Thunder Tech Tree');
}
