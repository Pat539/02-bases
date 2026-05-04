import { Component, computed, signal } from '@angular/core';
import { NgClass } from "../../../../node_modules/@angular/common/types/_common_module-chunk";
import { SignalFormControl } from '@angular/forms/signals/compat';
interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({

  templateUrl: './dragonball.html',

})



export class Dragonball {


name = signal('');
power = signal(0);

  characters = signal<Character[]>([
    {id: 1, name:'Goku', power:9001},
    // {id: 2, name:'Vegeta', power:8000},
    // {id: 3, name:'Piccolo', power:3000},
    // {id: 4, name:'Yamcha', power:500},
  ]);

  addCharacter() {

  if(!this.name() || !this.power() || this.power() <0) {
    return;
  }
  const newCharacter : Character ={
    id: this.characters().length+1,
    name: this.name(),
    power: this.power()
  }
  //opcion 1 no tan recomendada
  //this.characters().push(newCharacter);

  this.characters.update((list) => [...list, newCharacter]);
  this.resetFields();
}

resetFields(){
  this.name.set('');
  this.power.set(0);
}
  // powerClasses = computed(() => {
   // return {
     // 'text-danger':true,
    // };
 // })

}
