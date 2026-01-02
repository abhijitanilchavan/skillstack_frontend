import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-addcourses',
  templateUrl: './addcourses.component.html',
  styleUrls: ['./addcourses.component.css']
})
export class AddcoursesComponent implements OnInit {

  constructor(private fb:FormBuilder,private src:StudentService){}
  fg!:FormGroup;
  ngOnInit(): void {
   this.fg=this.fb.group({
    id:[],
    name:[],
    content:[],
    fees:[]
   });

  }

  onsave(){ 
    this.src.savecourses(this.fg.value).subscribe();
    alert("save")


  }


}
