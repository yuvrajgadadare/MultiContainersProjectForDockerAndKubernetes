import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers:[ApiService]
})
export class App implements OnInit {
  protected readonly title = signal('AngularApp');
  api=inject(ApiService);

  ngOnInit(): void {
      this.api.getData().subscribe(e=>{
        console.log(e);
      })
  }
}
