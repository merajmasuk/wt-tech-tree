import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TechTreeService {
  readonly url = 'http://localhost:3000';

  constructor() {
  }

  async getAllData() {
    const data = await fetch(this.url);
    return (await data.json()) ?? [];
  }
}
