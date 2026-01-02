import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-studentloginsucess',
  templateUrl: './studentloginsucess.component.html',
  styleUrls: ['./studentloginsucess.component.css']
})
export class StudentloginsucessComponent implements OnInit {
  constructor(private ac:ActivatedRoute,private src:StudentService,private router:Router){}
  st:any=null;
  cours!:any[];
  student!:any[];
  ngOnInit(): void {
   const id=this.ac.snapshot.paramMap.get('id');
   this.src.getdata(id).subscribe((a:any)=>{
    this.st=a;
   });
this.src.getcourses().subscribe((c:any)=>{
  this.cours=c;
})


  }
  onupdate(id:any){
    //alert("editpage")
    this.router.navigate(["/editpage",id]);
  }

  onpurchase(id:any,idd:any){
    alert("course"+id+"student"+idd);
    this.router.navigate(['/student-course',idd,id]);
  }


  show:any=false;


oncourses(sname:any){
  this.src.getcoursebyname(sname).subscribe((a:any)=>{
    this.student = Array.isArray(a) ? a : [a];
    this.show = true;
  });
}




  }





