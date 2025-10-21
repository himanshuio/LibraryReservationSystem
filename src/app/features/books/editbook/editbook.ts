
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../../services/bookservice';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-editbook',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './editbook.html',
  styleUrl: './editbook.css'
})
export class editbook implements OnInit {
  editForm!: FormGroup;
  bookId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    this.bookId = Number(this.route.snapshot.paramMap.get('id'));

    // create form
    this.editForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      totalCopies: [0, [Validators.required, Validators.min(1)]],
      availableCopies: [0, [Validators.required, Validators.min(0)]]
    });

    // load existing book data
    this.bookService.getBookById(this.bookId).subscribe((book) => {
      this.editForm.patchValue(book);
    });
  }

  onSubmit() {
    if (this.editForm.invalid) return;

    this.bookService.updateBook(this.bookId, this.editForm.value).subscribe({
      next: () => {
        alert('Book updated successfully!');
        this.router.navigate(['/books']);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to update book.');
      }
    });
  }
}