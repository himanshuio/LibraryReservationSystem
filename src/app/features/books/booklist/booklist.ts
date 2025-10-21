import { Component } from '@angular/core';
import { Book, BookService } from '../../../services/bookservice';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-booklist',
  imports: [FormsModule, CommonModule],
  templateUrl: './booklist.html',
  styleUrl: './booklist.css',
})
export class Booklist {
  books: Book[] = [];

  constructor(
    private bookService: BookService,
    private router: Router,
    public authService: AuthService
  ) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getAllBooks().subscribe((books) => {
      this.books = books;
    });
  }

  deleteBook(id: any) {
    if (!confirm('Are you sure you want to delete this book?')) return;
    this.bookService.deleteBook(id).subscribe(() => this.loadBooks());
  }

  editBook(id: any) {
    this.router.navigate(['/books/edit', id]);
  }

  addBook() {
    this.router.navigate(['/books/add']);
  }

  borrowBook(bookId: string) {
    this.bookService.borrowBook(bookId).subscribe({
      next: () => alert('Book borrowed successfully!'),
      error: (err) => alert('Error borrowing book: ' + err.error),
    });
  }

  login() {
    this.router.navigate(['/login']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']); // reload page
  }
  
  returnBook(bookId: string) {
    this.bookService.returnBook(bookId).subscribe({
      next: () => {
        alert('Book returned successfully!');
        this.loadBooks(); // optional: update book list after returning
      },
      error: (err) => {
        console.error(err);
        alert('Error returning book: ' + (err.error?.message || err.message));
      },
    });
  }

//   openMyReservations() {
//     this.bookService.getMyReservations().subscribe({
//       next: (res) => console.log('My Reservations:', res),
//       error: (err) => console.error(err),
//     });
//     this.router.navigate(['/my-reservations']); 
//   }
// }
}