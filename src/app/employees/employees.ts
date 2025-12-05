import { Component, OnInit } from '@angular/core';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeServices } from '../shared/employee.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [EmployeeForm, CommonModule],
  templateUrl: './employees.html',
  styles: ``,
})
export class Employees implements OnInit{

  constructor(public service: EmployeeServices, public form: EmployeeForm) {}

  // ngOnInit(): void {
  //   this.service.fetchEmployeeList();
  // }
  ngOnInit() {
    this.service.fetchEmployeeList().subscribe({
      next: (data) => {
        this.service.list.set(data);
        console.log(data);
      },
      error: (err) => {
        console.error("Erro:", err.message);
      }
    });
  }
  
  populateForm(selectedRecord: Employee) {
    this.form.employeeForm.setValue({
      _id: selectedRecord._id,
      fullName: selectedRecord.fullName,
    })
  }

}  
