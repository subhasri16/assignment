import { Component,OnInit } from '@angular/core';
import {ApiService } from  '../core/service/api.service'

@Component({
  selector: 'app-home',

  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  username : string = ''

  constructor (private Apiservice : ApiService) {}

  ngOnInit() {
    this.GetUnserDetails()
  }
active :Boolean = false;
  User: any[] = []

  GetUnserDetails() {
   this.Apiservice.GetUser().subscribe(
    (res : any) => {
      this.User = res
    },
    (err: any) => {
      console.log(err)
    }
   )
  }

}
