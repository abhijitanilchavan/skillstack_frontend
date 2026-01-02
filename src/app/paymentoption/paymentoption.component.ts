import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-paymentoption',
  templateUrl: './paymentoption.component.html',
  styleUrls: ['./paymentoption.component.css']
})
export class PaymentoptionComponent implements OnInit {
  constructor(private fb:FormBuilder,private ac:ActivatedRoute,private src:StudentService){}
  fg!:FormGroup;
  course:any;
  student:any;
  ngOnInit(): void {


  this.fg=this.fb.group({
  entry:[],
  studentName:[{ value: '', disabled: true }],
  courseName:[{ value: '', disabled: true }],
  fees:[{ value: '', disabled: true }]
});

const cid=this.ac.snapshot.paramMap.get('id');
const sid=this.ac.snapshot.paramMap.get('iid');

this.src.getcoursebyid(cid).subscribe((course:any)=>{
  this.course=course;

  this.fg.patchValue({
    courseName:course.name,
    fees:course.fees
  });

});

this.src.getdata(sid).subscribe((student:any)=>{
this.student=student;

this.fg.patchValue({
  studentName:student.name
});
});

  }
  onpayment(){
    alert("payment")
    this.src.purchasecourse(this.fg.getRawValue()).subscribe();
  }

}
