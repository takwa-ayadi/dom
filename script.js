// Sélectionner tous les produits du panier
const cards = document.querySelectorAll(".card");

// Fonction pour recalculer le total
function updateTotal() {
  let total = 0;
  const allCards = document.querySelectorAll(".card");

  allCards.forEach(card => {
    const unitPriceText = card.querySelector(".unit-price").textContent;
    const price = parseFloat(unitPriceText.replace("$", ""));
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += price * quantity;
  });

  document.querySelector(".total").textContent = total + " $";
}

// Parcourir chaque carte produit
cards.forEach(card => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const deleteBtn = card.querySelector(".fa-trash-alt");
  const heartBtn = card.querySelector(".fa-heart");
  const quantitySpan = card.querySelector(".quantity");

  // ➕ Incrémenter la quantité
  plusBtn.addEventListener("click", () => {
    let qty = parseInt(quantitySpan.textContent);
    qty++;
    quantitySpan.textContent = qty;
    updateTotal();
  });

  // ➖ Décrémenter la quantité (sans aller en dessous de 0)
  minusBtn.addEventListener("click", () => {
    let qty = parseInt(quantitySpan.textContent);
    if (qty > 0) {
      qty--;
      quantitySpan.textContent = qty;
      updateTotal();
    }
  });

  // 🗑️ Supprimer le produit
  deleteBtn.addEventListener("click", () => {
    card.remove();
    updateTotal();
  });

  // ❤️ Aimer / ne plus aimer (toggle de couleur)
  heartBtn.addEventListener("click", () => {
    heartBtn.style.color =
      heartBtn.style.color === "red" ? "black" : "red";
  });
});

// Calcul initial
updateTotal();
