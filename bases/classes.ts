class User {
  username: string;
 
  constructor(username: string) {
    this.username = username;
  }
 
  // méthode : une fonction qui appartient à la classe
  sayHello(): void {
    console.log("Hello " + this.username);
  }
}
 
const paul = new User("Paul");
const alice = new User("Alice");
paul.sayHello();   // Hello Paul
alice.sayHello();  // Hello Alice
console.log(new User("Paul"));  // Paul
console.log(new User("Alice"));  // Alice