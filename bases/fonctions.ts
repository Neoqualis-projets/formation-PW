// 1. Je DÉCLARE la fonction (j'écris la recette)
function sayHello(nom: string): void {
  console.log('Hello, '+ nom +'!');
  console.log(`Hello, ${nom}!`);
}
 
// 2. Je l'APPELLE (je cuisine)
sayHello("Alice");   // Hello, Alice!
sayHello("Bob");     // Hello, Bob!

//------------------------------------------------
function addPrices(a: number, b: number): number {
  return a + b;
}
 
const total = addPrices(29.99, 18.99);
console.log(`total = ${total}`);   // 46.99
//------------------------------------------------

function showTotal(total: number): number {
    return total+2
    console.log("Total : " + total);
}
 
showTotal(111111);
// affiche, mais ne rend rien


//-------------------------------------------------
// Forme classique
function sayHello1(name: string) {
  console.log("Hello " + name);
}
 
// Forme fléchée : même résultat
const sayHi = (name: string) => {  //(name: string) =>{---------}
  console.log("Hi " + name);
};
 
sayHi("Paul");   // Hi Paul
sayHello1("name")
