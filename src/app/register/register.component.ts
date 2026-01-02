import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  constructor(private fb:FormBuilder,private src:StudentService){}
  registerform!:FormGroup;
  ngOnInit(): void {
    this.registerform=this.fb.group({
      id:[],
      name:[],
      number:[],
      marks:[],
      username:[],
      password:[]
    });
   
  }
  register(){
    this.src.savedata(this.registerform.value).subscribe();
    alert("register sucessfull.....!!");
   
  }


}
