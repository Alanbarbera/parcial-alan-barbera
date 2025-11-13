import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotosComponent } from './photos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PhotosComponent],
  template: `<div class='container'>
  <div class='header'>
    <h2 class='text-primary'>TP Angular - Photos</h2>
    <div class='text-muted'>API: jsonplaceholder.typicode.com/photos</div>
  </div>
  <div class='card p-3 shadow-sm bg-white rounded'>
    <app-photos></app-photos>
  </div>
</div>`
})
export class AppComponent {}
