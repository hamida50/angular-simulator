interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  isRead: boolean;
}

class BookCollection {
  private books: Book[] = [];

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public removeBook(id: number): void {
    this.books = this.books.filter((book) => book.id !== id);
  }

  public findByTitle(title: string): Book | undefined {
    return this.books.find((book) => book.title.toLowerCase() === title.toLowerCase());
  }

  public getReadBooks(): Book[] {
    return this.books.filter((book) => book.isRead);
  }

  public changeStatus(id: number, isRead: boolean): void {
    this.books = this.books.map((book) => (book.id === id ? { ...book, isRead } : book));
  }

  public countUnread(): number {
    return this.books.filter((book) => !book.isRead).length;
  }
}

const collection: BookCollection = new BookCollection();

collection.addBook({ id: 1, title: 'Абай жолы', author: 'Мухтар Ауэзов', year: 1942, isRead: true });
collection.addBook({ id: 2, title: 'Война и мир', author: 'Лев Толстой', year: 1869, isRead: false });
collection.addBook({ id: 3, title: 'Капитанская дочка', author: 'Александр Пушкин', year: 1836, isRead: false });

console.log('Найдена:', collection.findByTitle('Война и мир'));
collection.changeStatus(2, true);
console.log('Прочитанные:', collection.getReadBooks());
collection.removeBook(1);
console.log('Непрочитанных:', collection.countUnread());

export {};
