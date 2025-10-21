import { Component } from '@angular/core';
import { BookDto, BookService } from '../../../services/bookservice';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-addbook',
  imports: [FormsModule,CommonModule],
  templateUrl: './addbook.html',
  styleUrl: './addbook.css'
})
export class Addbook {
title = '';
  author = '';
  totalCopies = 1;

  constructor(private bookService: BookService, private router: Router) {}

  addBook() {
    const dto: BookDto = { title: this.title, author: this.author, totalCopies: this.totalCopies };
    this.bookService.addBook(dto).subscribe(() => this.router.navigate(['/books']));
  }
}
