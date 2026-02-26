
import { Component, signal, inject,OnInit } from '@angular/core';
import { ExtratoService } from './service/extrato.service';
import { Transacao } from './models/transacao'; 
import { FormsModule } from '@angular/forms';
import { ItemTransacaoComponent } from './components/item-transacao/item-transacao.component';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports:[FormsModule, ItemTransacaoComponent, CurrencyPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Imersao-S3A2Desafio';

  saldoAtual = signal('0');
  soma = signal('0');
  // SIGNAL- Lista completa que servirá como banco de dados local na memória
  listaTransacoes = signal<Transacao[]>([]);
 
  // SIGNAL - lista que realmente vai aparecer na tela
  transacoesFiltradas = signal<Transacao[]>([]);
 
  // SIGNAL- Booleano para mostrar ou esconder o carregando na tela
  carregando = signal(false);
 
  // SIGNAL - Guarda o valor atual do filtro de autonoele é meio coice de porcomia
  filtroTipo = signal('');
 
  // Injeção de dependência - pede para o angular uma instancia de MotoService
  private extratoService = inject(ExtratoService);
 
  // CICLO DE VIDA  - que roda automaticamente assim que o componente for exibido
  ngOnInit(){
    this.carregarLancamentos();
  }
//  função que chama o serviço para buiscar os dados do json
  carregarLancamentos(){
    // ativa o aviso de "Carregando"
    this.carregando.set(true);
 
    // Se inscreve no Observable, quando o json chegar a função dentro do subscribe executa.
      this.extratoService.getTransacoes().subscribe(transacao => {
      this.listaTransacoes.set(transacao); //salva a lsita original
      this.transacoesFiltradas.set(transacao); //inicializa a lista na tela com todas as motos
      this.carregando.set(false); //desativa o aviso de carregando
    });
  }
 
  // função que dispara toda vez que o usario mexerr no filtro autonomia
    filtrar(){
      //  const target = e.target as HTMLInputElement;
       // console.log(target.value);
      const valorFiltro = this.filtroTipo(); //L~e o valor atual do signal
 
      // Atualizar a lista filtrada mantendo apenas motos com a autonomia maior ou igual ao filtro
      if (valorFiltro !== 'Tudo'){
            this.transacoesFiltradas.set(
                this.listaTransacoes().filter(t=> t.tipo === valorFiltro)
            )
            this.soma.set(this.transacoesFiltradas().reduce((soma, t) => {
              if(t.tipo === 'Crédito'){
                    return soma + t.valor;
                }else{  
                    return soma - t.valor;
                }
            }, 0).toString()
        );
        }else{
            this.transacoesFiltradas.set(this.listaTransacoes()); 

            this.soma.set(this.transacoesFiltradas().reduce((soma, t) => {
                    if(t.tipo === 'Crédito'){
                    return soma + t.valor;
                }else{  
                    return soma - t.valor;
                }
            }, 0).toString()
        );
            this.saldoAtual.set(this.soma());
        }
    }
 
}