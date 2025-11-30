import { Component } from '@angular/core';
import { EmployeeServices } from '../../shared/employee.service';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styles: ``,
})
export class EmployeeForm {
  
  constructor(public service: EmployeeServices) {}

  onSubmit() {
    console.log(this.service.employeeForm.value);
  }
}
