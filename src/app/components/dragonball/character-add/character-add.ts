import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-add',
  imports: [],
  templateUrl: './character-add.html',
})
export class CharacterAdd {


  //variables
name = signal('');
power = signal(0);
newCharacter = output<Character>();

  addCharacter() {
    if(!this.name() || !this.power() || this.power() <0) {
      return;
    }
    const newCharacterconst : Character ={
      id: Math.floor(Math.random()*1000),
      name: this.name(),
      power: this.power()
    }

    this.newCharacter.emit(newCharacterconst);
    this.resetFields();
    //opcion 1 no tan recomendada
    //this.characters().push(newCharacter);

  // this.characters.update((list) => [...list, newCharacter]);

  // console.log({newCharacter});
}

resetFields(){
  this.name.set('');
  this.power.set(0);
}

}
