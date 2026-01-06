import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from './shared/services/flowbite.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  // old way of defining service in constructor
  //  constructor(private flowbiteService: FlowbiteService) {} 

  // new way of defining service in constructor with inject() 
  _flowbiteService=inject(FlowbiteService);

  ngOnInit(): void {
    this._flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
      console.log('Flowbite initialized', flowbite);
    });
  }
}
