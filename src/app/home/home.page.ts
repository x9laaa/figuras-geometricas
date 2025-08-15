import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TrianguloComponent } from '../components/triangulo/triangulo.component';
import { CirculoComponent } from '../components/circulo/circulo.component';
import { 
  IonContent, IonSelect, IonSelectOption,IonItem, IonLabel
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonContent, TrianguloComponent, CirculoComponent, IonSelect, IonSelectOption,
    CommonModule, FormsModule , IonItem ,IonLabel
  ],
})
export class HomePage {
  figuraSeleccionada?: string;
  constructor() {}
}
