import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-adminloginsucess',
  templateUrl: './adminloginsucess.component.html',
  styleUrls: ['./adminloginsucess.component.css']
})
export class AdminloginsucessComponent implements OnInit {

  constructor(private src:StudentService){}
  at!:any[];
  ngOnInit(): void {
   this.src.alldata().subscribe((a:any)=>{
this.at=a;
   }); 
  }
  ondelete(id:any){
    this.src.delete(id).subscribe();
    window.location.reload();
    alert("delete sucessfully........!")
  }


}
