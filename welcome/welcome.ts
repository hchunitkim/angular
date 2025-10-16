import { Component, OnInit } from '@angular/core';
import { Route } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { routes } from '../app.routes';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css'
})
export class Welcome implements OnInit {
  id: string | null = null;
  appname: string | null = null;
 
  constructor(private router: ActivatedRoute) { }
  ngOnInit(): void {    

    this.router.queryParams.subscribe(params => {
      this.id = params['id'] || null; 
      this.appname = params['appname'] || null; 
    });
    
    // this.id = this.router.snapshot.queryParamMap.get('id');
   // this.appname = this.router.snapshot.queryParamMap.get('appname');
   // console.log(this.router.snapshot.queryParamMap.get('id'));
  }
}

