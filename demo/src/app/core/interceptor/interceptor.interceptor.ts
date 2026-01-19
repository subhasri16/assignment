import { Injectable } from '@angular/core';
import {HttpEvent, HttpInterceptor,HttpRequest,HttpHandler } from '@angular/common/http';
import { Observable } from 'rxjs';



@Injectable()
export class InterceptorInterceptor implements HttpInterceptor  {

  constructor() {}

  intercept( request:HttpRequest <unknown> , next: HttpHandler) : Observable<HttpEvent<unknown>>{
   
    const token = localStorage.getItem('gettoken');

    if(token) {
      request = request.clone({
          setHeaders : {Authorization : `Bearer ${token}`}
      })
    }
    
    return next.handle(request)

  }
 
}
