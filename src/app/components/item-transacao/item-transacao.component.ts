import { Component, input, output } from '@angular/core';
import { Transacao } from '../../models/transacao';
import { CurrencyPipe, DatePipe, NgClass } from "@angular/common";

@Component({
  selector: 'app-item-transacao',
  imports: [CurrencyPipe, NgClass],
  templateUrl: './item-transacao.component.html',
  styleUrl: './item-transacao.component.css'
})
export class ItemTransacaoComponent {

     transacao = input.required<Transacao>();

}
