import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-editcoursedetailspage',
  templateUrl: './editcoursedetailspage.component.html',
  styleUrls: ['./editcoursedetailspage.component.css']
})
export class EditcoursedetailspageComponent implements OnInit {

  constructor(private fb:FormBuilder,private ac:ActivatedRoute,private src:StudentService ){}
  fg!:FormGroup;
  
  ngOnInit(): void {
   this.fg=this.fb.group({
    id:[],
    name:[],
    content:[],
    fees:[]
   });

const id=this.ac.snapshot.paramMap.get('id');

this.src.getcoursebyid(id).subscribe((b:any)=>{
    this.fg.patchValue({
      id:b.id,
      name:b.name,
      content:b.content,
      fees:b.fees
    }) ;

});


  }
  onupdate(){
this.src.savecourses(this.fg.value).subscribe();
alert("save")
  }

}
