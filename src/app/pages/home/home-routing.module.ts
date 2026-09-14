import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomePage } from './home.page';
import { ProfileComponent } from 'src/app/components/profile/profile.component';
import { InformationComponent } from 'src/app/components/information/information.component';
import { EvaComponent } from 'src/app/components/eva/eva.component';
import { PendingNotificationsComponent } from 'src/app/components/pending-notifications/pending-notifications.component';
import { TermsComponent } from 'src/app/components/terms/terms.component';
import { PrivacyComponent } from 'src/app/components/privacy/privacy.component';

const routes: Routes = [
  {
    path: '',
    component: HomePage
  },
  {
    path: 'profile',
    component: ProfileComponent
  },
  {
    path: 'information',
    component: InformationComponent
  },
  {
    path: 'pending-notifications',
    component: PendingNotificationsComponent
  },
  {
    path: 'eva',
    component: EvaComponent
  },
  {
    path: 'terms',
    component: TermsComponent
  },
  {
    path: 'privacy',
    component: PrivacyComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomePageRoutingModule {}
