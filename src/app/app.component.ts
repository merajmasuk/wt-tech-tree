import { Component } from '@angular/core';
import { TechTreePageComponent } from './components/tech-tree-page/tech-tree-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TechTreePageComponent],
  template: `<app-tech-tree-page></app-tech-tree-page>`,
})
export class AppComponent {}
