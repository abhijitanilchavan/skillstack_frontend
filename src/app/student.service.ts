import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http:HttpClient) {}

  savedata(st:any){
   return this.http.post('http://localhost:8080/savedata',st);
  }


   logincheck(un:any,ps:any){
    return this.http.get(`http://localhost:8080/login/${un}/${ps}`);
  }
  getdata(id:any){
    return this.http.get('http://localhost:8080/singledata/'+id);
  }
  alldata(){
    return this.http.get('http://localhost:8080/getdata');
  }

  delete(id:any){
    return this.http.delete('http://localhost:8080/delete/'+id)
  }

  savecourses(c:any){
    return this.http.post('http://localhost:8080/savecourses',c);
  }

 getcourses(){
  return this.http.get('http://localhost:8080/courses');
 }
 getcoursebyid(id:any){
  return this.http.get('http://localhost:8080/cousebyid/'+id);
 }

 purchasecourse(d:any){
  return this.http.post('http://localhost:8080/saveinformation',d);
 }


 getcoursebyname(s:String){
  return this.http.get('http://localhost:8080/bystname/'+s);
 }

 deletecourse(id:number){
  return this.http.delete('http://localhost:8080/deletecourse/'+id);
 }
  


}
