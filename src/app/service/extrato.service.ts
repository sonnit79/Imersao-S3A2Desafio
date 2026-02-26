import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { Transacao } from "../models/transacao";
import { HttpClient } from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class ExtratoService {

  constructor() { }

    private http = inject(HttpClient);
    private jsonUrl='lancamentos.json';

    getTransacoes(): Observable<Transacao[]>{
    return this.http.get<Transacao[]>(this.jsonUrl);      
    }   
}
