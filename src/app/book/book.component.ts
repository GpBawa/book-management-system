import { Component, OnInit } from '@angular/core';
import { Book } from '../models/book.model';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})
export class BookComponent implements OnInit {
  title: string = '';
  author: string = '';
  books: Book[] = [];
  
  ngOnInit(): void {
    let saveBooks = localStorage.getItem('books');
    this.books = saveBooks?JSON.parse(saveBooks):[];
  }
  addBook() {
    if (this.title.trim().length) {
      let book = { 
        id: Date.now(),
        title: this.title, 
        author: this.author };
      this.books.push(book);
      localStorage.setItem('books', JSON.stringify(this.books));
      this.title = '';
      this.author = '';
    }
  }
  deleteBook(index:number) {
    this.books.splice(index, 1);
    localStorage.setItem('books', JSON.stringify(this.books));
  }

}
