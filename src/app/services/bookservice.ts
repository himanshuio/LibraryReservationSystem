import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Book {
  id: string;
  title: string;
  author: string;
  totalCopies: number;
  availableCopies: number;
}

export interface BookDto {
  title: string;
  author: string;
  totalCopies: number;
}

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private apiUrl = 'https://localhost:7222/api/books'; 

  constructor(private http: HttpClient) {}

  getAllBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  getBookById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  addBook(bookDto: BookDto): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, bookDto);
  }

  updateBook(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/update/${id}`, data);
  }

  deleteBook(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  borrowBook(bookId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/Reservations/borrow/${bookId}`, {});
  }

  returnBook(bookId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/Reservations/return/${bookId}`, {});
  }

  getMyReservations(): Observable<any> {
    return this.http.get(`${this.apiUrl}/Reservations/my`);
  }
}
