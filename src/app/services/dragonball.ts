import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';


const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters): []; // si no hay nada un array vacio

}
//transforma la clase en un servicio
@Injectable({
  providedIn: 'root' // a nivel global
})

//es un servicio
export class DragonballService {

characters = signal<Character[]>(loadFromLocalStorage());

/*   characters = signal<Character[]>([
    {id: 1, name:'Goku', power:9001},
    {id: 2, name:'Vegeta', power:8000},
  ]); */


  saveToLocalStorage = effect(() => {
    console.log(`Character count ${this.characters().length}`);
    // con esto estamos solamente grabando en el localstorage, pero character es un arreglo y local
    //storage solo permite string, por eso es que usamos el JSON.stringify para guardar el arreglo como string
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  })

  addCharacter(character: Character) {
    this.characters.update(
      list=> [...list,character]
    )
  }

}
