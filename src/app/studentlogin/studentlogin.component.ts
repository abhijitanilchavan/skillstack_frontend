import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { StudentService } from '../student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-studentlogin',
  templateUrl: './studentlogin.component.html',
  styleUrls: ['./studentlogin.component.css']
})
export class StudentloginComponent implements OnInit {
  constructor(private fb:FormBuilder,private src:StudentService,private router:Router){}
  fg!:FormGroup;
  ngOnInit(): void {
   this.fg=this.fb.group({
    username:[],
    password:[]
   })
  }
  stuu:any;
  login(){
  const un=this.fg.controls['username'].value;
  const ps=this.fg.controls['password'].value;

  this.src.logincheck(un,ps).subscribe((a:any)=>{
   this.stuu=a;
   console.log(a)
   console.log(this.stuu.username)
   const id=this.stuu.id;
if(un===this.stuu.username && ps===this.stuu.password){
this.router.navigate(['/stuloginsucess',id]);
  alert("login........!")
}else{
  alert("you are not user");
}
  });
    
  }

}
