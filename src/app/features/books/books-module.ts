import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BooksRoutingModule } from './books-routing-module';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [],
  imports: [
       CommonModule,   // <-- needed for *ngFor, *ngIf
    FormsModule,  
    BooksRoutingModule
  ]
})
export class BooksModule { }
