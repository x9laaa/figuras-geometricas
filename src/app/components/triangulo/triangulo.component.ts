import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardContent, IonCardHeader, IonButton, IonCardSubtitle, IonCardTitle, IonText, IonItem, IonLabel, IonInput } from '@ionic/angular/standalone';
import { TrianguloEscaleno } from 'src/app/models/triangulo-escaleno';


@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [FormsModule, IonCard, IonCardHeader, CommonModule, IonCardTitle, IonButton, IonCardSubtitle, IonCardContent, IonText, IonItem, IonLabel, IonInput],
})
export class TrianguloComponent implements OnInit {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  resultado: number | null = null;

  constructor() { }

  ngOnInit() { }
  calcular() {
    if (this.ladoA != null && this.ladoB != null && this.ladoC != null && this.ladoA > 0 && this.ladoB > 0 && this.ladoC > 0) {
      const triangulo = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
      this.resultado = triangulo.calcularPerimetro();
    } else {
      this.resultado = null;
    }
  }

  

}

