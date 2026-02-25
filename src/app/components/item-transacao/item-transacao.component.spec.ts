import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemTransacaoComponent } from './item-transacao.component';

describe('ItemTransacaoComponent', () => {
  let component: ItemTransacaoComponent;
  let fixture: ComponentFixture<ItemTransacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemTransacaoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemTransacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
