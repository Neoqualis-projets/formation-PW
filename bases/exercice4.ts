class Product{
    name: string;
    price: number;
    constructor(name: string, price: number){
        this.name = name;
        this.price = price;
    }
    describe(): void {
        console.log(`Product: ${this.name}, Coûte: ${this.price}, `);
    }
}
const product1 = new Product("Laptop", 999.99);
product1.describe();
const product2 = new Product("Smartphone", 499.99);
product2.describe();