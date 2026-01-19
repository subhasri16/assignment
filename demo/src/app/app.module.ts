import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {FormsModule} from '@angular/forms';
import{AppRoutingModule} from '../app/app-routing.module'
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import {InterceptorInterceptor} from '../app/core/interceptor/interceptor.interceptor'
import {HttpClientModule , HTTP_INTERCEPTORS ,} from '@angular/common/http'

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [ {provide : HTTP_INTERCEPTORS , useClass: InterceptorInterceptor , multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
