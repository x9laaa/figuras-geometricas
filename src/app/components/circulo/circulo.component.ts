import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardContent, IonCardHeader, IonButton, IonCardSubtitle, IonCardTitle, IonText, IonItem, IonLabel, IonInput } from '@ionic/angular/standalone';
import { Circulo } from 'src/app/models/circulo';;
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [FormsModule, IonCard, IonCardHeader, CommonModule, IonCardTitle, IonButton, IonCardSubtitle, IonCardContent, IonText, IonItem, IonLabel, IonInput],
})
export class CirculoComponent implements OnInit {


  radio: number | null = null;
  resultado: number | null = null;

  calcular() {
    if (this.radio != null && this.radio > 0) {
      const circulo = new Circulo(this.radio);
      this.resultado = circulo.calcularPerimetro();
    } else {
      this.resultado = null;
    }
  }
  constructor() { }

  ngOnInit() { }
}
