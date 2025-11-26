import { TableModule } from 'primeng/table';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { ProgressBarModule } from 'primeng/progressbar';
import { ButtonModule } from 'primeng/button';
import { SliderModule } from 'primeng/slider';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CascadeSelectModule } from 'primeng/cascadeselect';
import { NgModule } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { BadgeModule } from 'primeng/badge';
import { SidebarModule } from 'primeng/sidebar';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { StyleClassModule } from 'primeng/styleclass';
import { SplitterModule } from 'primeng/splitter';   
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { DataViewModule } from 'primeng/dataview';
import { RatingModule } from 'primeng/rating';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { NavbarComponent } from './components/navbar/navbar.component';


export let modules = [

  ToggleButtonModule,
  ReactiveFormsModule,
  FormsModule,
  RatingModule,
  DataViewModule,
  OverlayPanelModule,
  SplitterModule,
  SidebarModule,
  StyleClassModule,
  BadgeModule,
  AvatarModule,
  RippleModule, 
  MenubarModule,
  TableModule,
  CommonModule,
  InputTextModule,
  TableModule,
  TagModule,
  ConfirmDialogModule,
  ToastModule,
  DialogModule,
  RadioButtonModule,
  CascadeSelectModule,
  DropdownModule,
  MultiSelectModule,
  ProgressBarModule,
  ButtonModule,
  SliderModule,
  HttpClientModule,
];


@NgModule({
  declarations: [NavbarComponent],
  imports: [...modules],
  exports: [...modules, NavbarComponent],
})
export class SharedModule {}
