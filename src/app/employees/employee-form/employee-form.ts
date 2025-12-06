import { Component } from '@angular/core';
import { EmployeeServices } from '../../shared/employee.service';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FormBuilder, FormGroup } from '@angular/forms';


@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ ReactiveFormsModule ],
  templateUrl: './employee-form.html',
  styles: ``,
})

export class EmployeeForm {
  public employeeForm: FormGroup;
  public submitted: boolean = false;
  
  constructor(public fb: FormBuilder, private employeeServices: EmployeeServices) {
      this.employeeForm = this.fb.group({
        _id: [''],
        fullName: ['', Validators.required],
        position: ['', Validators.required],
        location: [''],
        salary: ['', Validators.required],
      })
  }

  onSubmit() {
    this.submitted = true;
    if(this.employeeForm.valid) {
      // debugger
      if (this.employeeForm.get('_id')?.value == '')
      // Envia um post no back-end com os dados do formulário em JSON
        this.employeeServices.create(this.employeeForm.value).subscribe({         // subscribe é a resposta do servidor e devolve o id(res)
          next: (res) => { 
            console.log(res);
            this.submitted = false;
            this.employeeServices.fetchEmployeeList().subscribe(data => {
              this.employeeServices.list.set(data)
            });
            this.employeeForm.reset();
          },
          error: (err) => {
            console.log("Erro ao criar " + err)
          },
          complete: () => {
            alert("Funcionário criado com sucesso");
          }
        })
      else {
        this.employeeServices.putEmployee(this.employeeForm.value._id, this.employeeForm.value).subscribe({
          next: () => {
            this.employeeServices.fetchEmployeeList().subscribe(data => {
              this.employeeServices.list.set(data)
            })
            this.employeeForm.reset()
          },
          error: (err) => {
            console.log("Erro ao atualizar: " + err)
          },
          complete: () => {
            alert("Funcionário atualizado com sucesso");
          }
        })
      }
    }
  }
}
