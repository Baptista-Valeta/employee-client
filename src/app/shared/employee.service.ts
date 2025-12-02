import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class EmployeeServices {
  readonly baseUrl: string = "http://localhost:3000/api/";
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json' // Indica ao servidor que o conteúdo enviado será em JSON
    })
  }
  
  constructor(private http: HttpClient) {} // Para que as requisições sejam possíveis com os métodos http

  // payload representa o objecto com os dados do cliente
  create(payload: any) {
    return this.http.post(`${this.baseUrl}employees`, payload, this.httpOptions)
  }

  private errorHandler(error: HttpErrorResponse) {
    if(error.status === 0) {
      console.error("Ocorreu um erro: ", error.error)
    }else {
      console.error(`O corpo do código ${error.status} retornado pelo backend foi: ${error.error}`)
    }
    return throwError(() => new Error("Ocorreu um problema: tente novamente mais tarde."));
  }

  // http.post<Config>('/api/config', newConfig).subscribe(config => {
  //   console.log('Updated config:', config);
  // });

}
