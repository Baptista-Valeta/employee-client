import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
// import { EmployeeForm } from '../employees/employee-form/employee-form';
import { Employee } from './employee.model';

@Injectable({
  providedIn: 'root',
})

export class EmployeeServices {
  readonly baseUrl: string = "http://localhost:3000/api/";
  list = signal<Employee[]>([]); 
  

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json' // Indica ao servidor que o conteúdo enviado será em JSON
    })
  };
  
  constructor(private http: HttpClient) {} // Para que as requisições sejam possíveis com os métodos http

  // payload representa o objecto com os dados do cliente
  create(payload: any) {
    return this.http.post(`${this.baseUrl}employees`, payload, this.httpOptions)
      .pipe(catchError(this.errorHandler))
  }

  putEmployee(id: string, payload: any) {
    return this.http.put(`${this.baseUrl}employees/${id}`, payload, this.httpOptions)
      .pipe(catchError(this.errorHandler))
  }

  deleteEmployee(id: string) {
    return this.http.delete(`${this.baseUrl}employees/${id}`)
      .pipe(catchError(this.errorHandler))
  }


  // fetchEmployeeList() {
  //   this.http.get(`${this.baseUrl}employees`)
  //     .pipe(catchError(this.errorHandler))
  //     .subscribe(data => {
  //       this.list = data as Employee[];
  //       console.log(data)
  //     })
// }

  // Método get para buscar dados do servidor
  fetchEmployeeList() {
    return this.http.get<Employee[]>(`${this.baseUrl}employees`)
      .pipe(catchError(this.errorHandler))
      // .subscribe(data => {this.list.set(data)})
  }

  addToDoList(employee: Employee) {
    this.list.update(old=> [...old, employee]);
  }


  private errorHandler(error: HttpErrorResponse) {
    if(error.status === 0) {
      console.error("Erro de rede ou servido offline: ", error.error)
    }else {
      console.error(`O corpo do código ${error.status} retornado pelo backend foi: ${error.error}`)
    }

    // Retorna erro paro o componente
    return throwError(() => new Error("Ocorreu um problema: tente novamente mais tarde."));
  }

  // http.post<Config>('/api/config', newConfig).subscribe(config => {
  //   console.log('Updated config:', config);
  // });

}

/*

  postEmployee () {
    return this.http.post(this.baseUrl, this.employeeForm.value)
      .pipe(catchError(this.errorHandler))
  }

*/ 