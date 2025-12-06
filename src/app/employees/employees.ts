import { Component, OnInit, ViewChild } from '@angular/core';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeServices } from '../shared/employee.service';
import { CommonModule } from '@angular/common';
import { Employee } from '../shared/employee.model';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [EmployeeForm, CommonModule],
  templateUrl: './employees.html',
  styles: ``,
})
export class Employees implements OnInit{

  @ViewChild(EmployeeForm) formComponent!: EmployeeForm;

  constructor(public service: EmployeeServices) {}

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
    this.formComponent.employeeForm.setValue({
      _id: selectedRecord._id,
      fullName: selectedRecord.fullName,
      location: selectedRecord.location,
      position: selectedRecord.position,
      salary: selectedRecord.salary
    })
  }

  onDelete(id: string) {
    if(confirm("Deseja mesmo remover este funcionário?")) {
      this.service.deleteEmployee(id).subscribe(res => {
        this.service.fetchEmployeeList().subscribe(data => {
          this.service.list.set(data);
        })
        alert("Deletado")
      })
    }
  }
}  
