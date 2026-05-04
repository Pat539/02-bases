import { Component, signal, computed} from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-hero-page',
  imports: [UpperCasePipe],
  templateUrl: './hero-page.html',
  styleUrl: './hero-page.css',
})
export class HeroPage {

  sname = 'Ironman';
  iage = 45;
  name = signal(this.sname);
  age = signal(this.iage);

heroDescription = computed(() => {
  const description =  `${ this.name() } - ${ this.age() }`;
  return description;
})

  getHeroDescription () {
    return `${ this.name() } - ${ this.age() }`;
  }
  changeHero(){
    this.name.update(n => 'Sipderman');
    this.age.update(a => 22);
  }

  changeAge() {
    this.age.set(60);
      throw new Error('Method not implemented.');
}
  resetForm(){
    this.name.set(this.sname)
    this.age.set(this.iage);
  }

  capitalizedName = computed(() => {
    return  this.name().toUpperCase();
  }
)

  capitalizedText() {
    return this.name().toUpperCase();
  };

}
