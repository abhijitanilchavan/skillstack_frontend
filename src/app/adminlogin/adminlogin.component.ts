import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.css']
})
export class AdminloginComponent implements OnInit {

  constructor(private fb:FormBuilder,private router:Router){}
  fg!:FormGroup;
  ngOnInit(): void {
    this.fg=this.fb.group({
      username:[],
      password:[]
    });


  }

  adminlogin(){
    const un=this.fg.controls['username'].value;
    const ps=this.fg.controls['password'].value;
    if(un==="admin" && ps==="admin@123"){
this.router.navigateByUrl('/adminlogsucess');
    }else{
      alert("something wrong !")
    }
  }

}
