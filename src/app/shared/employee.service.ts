import { Injectable } from '@angular/core';
import { FormBuilder } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})

export class EmployeeServices {

  constructor(private fb: FormBuilder) { };

  employeeForm = this.fb.group({
    _id: null,
    fullName: [''],
    position: [''],
    location: [''],
    salary: 0,
  })
}


// import { Injectable } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';

// @Injectable({
//   providedIn: 'root',
// })
// export class EmployeeServices {

//   constructor(private fb: FormBuilder) {}

//   createForm(): FormGroup {
//     return this.fb.group({
//       _id: [null],
//       fullName: ['', Validators.required],
//       position: ['', Validators.required],
//       location: [''],
//       salary: [0, Validators.min(0)],
//     });
//   }  
// }
