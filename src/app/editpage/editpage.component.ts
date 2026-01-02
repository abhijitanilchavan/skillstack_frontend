import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { StudentService } from '../student.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-editpage',
  templateUrl: './editpage.component.html',
  styleUrls: ['./editpage.component.css']
})
export class EditpageComponent implements OnInit {

  constructor(private fb:FormBuilder,private src:StudentService,private ac:ActivatedRoute){}

  editpages!:FormGroup;
  ngOnInit(): void {
  this.editpages=this.fb.group({
id:[],
name:[],
number:[],
marks:[],
username:[],
password:[]
  });

  const id=this.ac.snapshot.paramMap.get('id');
  this.src.getdata(id).subscribe((a:any)=>{
  this.editpages.patchValue({
   id:a.id,
    name:a.name,
    number:a.number,
    marks:a.marks,
    username:a.username,
    password:a.password

  });

  });
  
  }


  editpage(){
    this.src.savedata(this.editpages.value).subscribe();
    alert("Update Sucessfully...........!!")
    
  }
}
