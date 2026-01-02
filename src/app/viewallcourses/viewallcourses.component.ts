import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-viewallcourses',
  templateUrl: './viewallcourses.component.html',
  styleUrls: ['./viewallcourses.component.css']
})
export class ViewallcoursesComponent implements OnInit {
  constructor(private src:StudentService,private router:Router){}
  courses!:any[];
  ngOnInit(): void {
 
this.src.getcourses().subscribe((a:any)=>{
this.courses=a;

});
  }
  onedit(id:number){
alert(id);
this.router.navigate(['/editcourse',id]);
  }

  ondelete(id:number){
   this.src.deletecourse(id).subscribe();
   window.location.reload();
   alert("deletes.........!!");
  }

}
