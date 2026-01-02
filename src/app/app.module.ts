import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {HttpClientModule} from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RegisterComponent } from './register/register.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { StudentloginComponent } from './studentlogin/studentlogin.component';
import { StudentloginsucessComponent } from './studentloginsucess/studentloginsucess.component';
import { AdminloginsucessComponent } from './adminloginsucess/adminloginsucess.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from './home/home.component';
import { EditpageComponent } from './editpage/editpage.component';
import { AddcoursesComponent } from './addcourses/addcourses.component';
import { PaymentoptionComponent } from './paymentoption/paymentoption.component';
import { ViewallcoursesComponent } from './viewallcourses/viewallcourses.component';
import { EditcoursedetailspageComponent } from './editcoursedetailspage/editcoursedetailspage.component';

@NgModule({
  declarations: [
    AppComponent,
    RegisterComponent,
    AdminloginComponent,
    StudentloginComponent,
    StudentloginsucessComponent,
    AdminloginsucessComponent,
    HomeComponent,
    EditpageComponent,
    AddcoursesComponent,
    PaymentoptionComponent,
    ViewallcoursesComponent,
    EditcoursedetailspageComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
