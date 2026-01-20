import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PlatformComponent } from './platform/platform.component';
import { SolutionsComponent } from './solutions/solutions.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'platform', component: PlatformComponent },
  { path: 'solutions', component: SolutionsComponent },
  { path: '**', redirectTo: '' }
];
