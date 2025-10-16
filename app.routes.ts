import { Routes } from '@angular/router';
import { CrisisList } from './crisis-list/crisis-list';
import { HeroesList } from './heroes-list/heroes-list';
import { Welcome } from './welcome/welcome';

export const routes: Routes = [
{ path: 'application', component: CrisisList},
{ path: 'mainhome', component: HeroesList},
{ path: 'approval', component: Welcome}
];
