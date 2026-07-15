class Book {
  private isbn: string;
  private title: string;
  private author: string;
  private price: number;

  constructor(isbn: string, title: string, author: string, price: number) {
    this.isbn = isbn;
    this.title = title;
    this.author = author;
    this.price = price;
  }

  public getIsbn(): string {
    return this.isbn;
  }

  public getTitle(): string {
    return this.title;
  }

  public getAuthor(): string {
    return this.author;
  }

  public getPrice(): number {
    return this.price;
  }

  public getInfo(): string {
    return ` - ${this.title} (${this.isbn}): ${this.price} บาท`;
  }
}

class Cart {
  private cartId: string;
  private books: Book[] = [];

  constructor(cartId: string) {
    this.cartId = cartId;
  }

  // เพิ่มหนังสือเข้าตะกร้า
  public addBook(book: Book): void {
    this.books.push(book);
  }

  // รวมราคาหนังสือทั้งหมดในตะกร้า
  public getTotalPrice(): number {
    let total = 0;
    for (const book of this.books) {
      total += book.getPrice();
    }
    return total;
  }

  // แสดงใบเสร็จรับเงินทั้งหมดออกทาง console
  public getInfo(): void {
    console.log("=== ใบเสร็จรับเงิน ===");
    console.log(`รหัสตะกร้า: ${this.cartId}`);
    console.log("รายการ:");
    for (const book of this.books) {
      console.log(book.getInfo());
    }
    console.log(`ราคารวม: ${this.getTotalPrice()} บาท`);
  }
}


const book1 = new Book("978-0132350884", "Clean Code", "Robert C. Martin", 450);
const book2 = new Book(
  "978-1234567890",
  "TypeScript Deep Dive",
  "Basarat Ali Syed",
  320
);

const cart = new Cart("C001");
cart.addBook(book1);
cart.addBook(book2);
cart.getInfo();