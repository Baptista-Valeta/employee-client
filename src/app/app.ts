import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employees } from './employees/employees';
import { EmployeeForm } from './employees/employee-form/employee-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Employees, EmployeeForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
}
