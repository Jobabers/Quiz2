// 1. คลาส Book (เปลี่ยนชื่อจาก Bookshop เป็น Book เพื่อให้ตรงกับการนำไปใช้ทั้งหมด)[cite: 1]
class Book {
    private isbn: string; 
    private title: string; 
    private author: string;
    private price: number;

    constructor(isbn: string, title: string, author: string, price: number){
        this.isbn = isbn;
        this.title = title;
        this.author = author;
        this.price = price;
    }

    // แก้ไขให้ Return ค่าตัวแปรที่ประกาศไว้จริง ๆ ข้างบน[cite: 1]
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
    
    public showInfor(): void {
        console.log("รหัสหนังสือ (ISBN): " + this.isbn);
    }
}

// 2. คลาส Cart[cite: 1]
class Cart {
    private cartId: string; // ปรับชื่อตัวแปรให้ตรงกับ getInfo()[cite: 1]
    private books: Book[];  // ใช้ b ตัวเล็ก เพื่อให้ตรงกับคำสั่งด้านล่างทั้งหมด[cite: 1]
    
    constructor(cartId: string){
        this.cartId = cartId;
        this.books = [];
    }

    public addBook(book: Book): void {
        this.books.push(book); // เพิ่มลงใน Array books ตัวเล็ก
    }

    public getTotalPrice(): number {
        let total = 0;
        for (const book of this.books) {
            total += book.getPrice();
        }
        return total;
    }

    public getInfo(): void {
        console.log("=== ใบเสร็จรับเงิน ===");
        console.log("รหัสตะกร้า: " + this.cartId); // ดึงค่าจาก cartId ได้ถูกต้อง[cite: 1]
        console.log("รายการ:");
        this.books.forEach(book => {
            // เรียกใช้ getTitle() และ getIsbn() จากคลาส Book ได้อย่างถูกต้อง[cite: 1]
            console.log(`- ${book.getTitle()} (${book.getIsbn()}): ${book.getPrice()} บาท`);
        });
        console.log("ราคารวม: " + this.getTotalPrice() + " บาท");
    }
}

// === การทำงานของโปรแกรมตาม Expected Output ===[cite: 1]
const book1 = new Book("978-0132350884", "Clean Code", "Robert C. Martin", 450);
const book2 = new Book("978-1234567890", "TypeScript Deep Dive", "Basarat Ali Syed", 320);

const myCart = new Cart("CO01");
myCart.addBook(book1);
myCart.addBook(book2);

myCart.getInfo();