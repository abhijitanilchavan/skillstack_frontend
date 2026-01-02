import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { StudentloginComponent } from './studentlogin/studentlogin.component';
import { StudentloginsucessComponent } from './studentloginsucess/studentloginsucess.component';
import { AdminloginsucessComponent } from './adminloginsucess/adminloginsucess.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { HomeComponent } from './home/home.component';
import { EditpageComponent } from './editpage/editpage.component';
import { AddcoursesComponent } from './addcourses/addcourses.component';
import { PaymentoptionComponent } from './paymentoption/paymentoption.component';
import { ViewallcoursesComponent } from './viewallcourses/viewallcourses.component';
import { EditcoursedetailspageComponent } from './editcoursedetailspage/editcoursedetailspage.component';

const routes: Routes = [
  {path:'',redirectTo:'/',pathMatch:'full'},
{path:'register',component:RegisterComponent},
{path:'studentlogin',component:StudentloginComponent},
{path:'stuloginsucess/:id',component:StudentloginsucessComponent},
{path:'adminlogin',component:AdminloginComponent},
{path:'adminlogsucess',component:AdminloginsucessComponent},
{path:'editpage/:id',component:EditpageComponent},
{path:'courses',component:AddcoursesComponent},
{path:'student-course/:iid/:id',component:PaymentoptionComponent},
{path:'view-courses',component:ViewallcoursesComponent},
{path:'editcourse/:id',component:EditcoursedetailspageComponent},
{path:'**',component:HomeComponent}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
