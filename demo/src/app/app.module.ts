import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {FormsModule} from '@angular/forms';
import{AppRoutingModule} from '../app/app-routing.module'
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import {CommonModule} from '@angular/common'
import {HTTP_INTERCEPTORS, HttpClientModule  } from '@angular/common/http'
import { AuthInterceptor } from './core/interceptor/interceptor.interceptor';
import { HighlightDirective } from './shared/diractives/highlight.directive';
import { ReversePipe } from './shared/pipes/reverse.pipe';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HighlightDirective,
    ReversePipe
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [{provide : HTTP_INTERCEPTORS , useClass: AuthInterceptor , multi: true} ],
  bootstrap: [AppComponent]
})
export class AppModule { }
