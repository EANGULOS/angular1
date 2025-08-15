import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UpperCasePipe, DatePipe,NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoCard } from './producto-card/producto-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UpperCasePipe, DatePipe, NgFor, NgIf, FormsModule, ProductoCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  titulo: string = "Lista de productos";
  fechaHoy: Date = new Date();

  mostrarLista: boolean=true;

  nuevoProducto: string = '';

  productos =[
     {nombre : 'Laptop'},
     {nombre: 'Mouse'},
     {nombre:'Teclado'},
     {nombre: 'Monitor'}
  ];

  toggleLista(){
    this.mostrarLista= !this.mostrarLista;
  }

  agregarProducto(){
    if (this.nuevoProducto.trim() !== ''){
      this.productos.push({nombre:this.nuevoProducto});
      this.nuevoProducto ='';//limpia el input
    }
  }
}
