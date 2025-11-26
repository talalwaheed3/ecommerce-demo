import { Component, OnInit } from "@angular/core";

@Component({
  selector: 'app-core',
  templateUrl: './core.component.html'
})
export class CoreComponent implements OnInit{

  ngOnInit(): void {
      console.log('in ngOnInit of CoreComponent')
  }
}
