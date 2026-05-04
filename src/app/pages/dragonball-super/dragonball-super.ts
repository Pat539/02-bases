import { Component, inject } from '@angular/core';
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAdd } from "../../components/dragonball/character-add/character-add";
import { DragonballService } from '../../services/dragonball';

@Component({
  selector: 'dragonball-super',
  templateUrl: './dragonball-super.html',
  imports: [CharacterList, CharacterAdd],
})


export class DragonballSuper {

  public dragonballService = inject( DragonballService); // esta es la nueva manera de inyectar dependencias
/*  La vieja manera de inyectar dependencias
    constructor(
      public dragonballService: DragonballService
  ) { } */

}
