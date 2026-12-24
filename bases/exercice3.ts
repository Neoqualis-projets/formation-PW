function welcome(username: string): void {
  console.log("Bienvenue " + username);
}
 
function cartTotal(price: number, quantity: number): number {
  return price * quantity;
}
 
welcome("standard_user");        // Bienvenue standard_user
 
const totalproduit = cartTotal(29.99, 2);
console.log(`Total produit = ${totalproduit} $`);               