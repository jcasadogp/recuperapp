import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { IonicModule } from '@ionic/angular';

import { HomePageRoutingModule } from './home-routing.module';

import { HomePage } from './home.page';
import { ProfileComponent } from 'src/app/components/profile/profile.component';
import { InformationComponent } from 'src/app/components/information/information.component';
import { EvaComponent } from 'src/app/components/eva/eva.component';
import { PendingNotificationsComponent } from 'src/app/components/pending-notifications/pending-notifications.component';
import { TermsComponent } from 'src/app/components/terms/terms.component';
import { PrivacyComponent } from 'src/app/components/privacy/privacy.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule
  ],
  declarations: [HomePage, ProfileComponent, InformationComponent, PendingNotificationsComponent, EvaComponent, TermsComponent, PrivacyComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomePageModule {}
