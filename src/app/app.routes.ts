import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { HeroPage } from './pages/hero/hero-page/hero-page';
import { Dragonball } from './pages/dragonball/dragonball';
import { DragonballSuper } from './pages/dragonball-super/dragonball-super';

export const routes: Routes = [

        { path: '', component: CounterPageComponent},
        { path:'hero', component: HeroPage,},
        {path:'dragonball', component: Dragonball},
         {path:'dragonball-super', component: DragonballSuper},
        {
          path: '**',
          redirectTo: '',
        } ,
];
