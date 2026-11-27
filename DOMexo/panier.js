// Sélection des éléments
const plusButtons = document.querySelectorAll('.fa-plus-circle');
const minusButtons = document.querySelectorAll('.fa-minus-circle');
const deleteButtons = document.querySelectorAll('.fa-trash-alt');
const heartButtons = document.querySelectorAll('.fa-heart');
const totalElement = document.querySelector('.total');

// Fonction de calcul du prix total
function updateTotalPrice() {
  let total = 0;
  // On récupère toutes les cartes produits (.card) encore affichées
  const cards = document.querySelectorAll('.card');

  cards.forEach((card) => {
    const unitPriceElement = card.querySelector('.unit-price');
    const quantityElement = card.querySelector('.quantity');

    if (unitPriceElement && quantityElement) {
      // Extrait uniquement les chiffres du prix (ex: "100 $" -> 100)
      const unitPrice = parseFloat(unitPriceElement.textContent);
      const quantity = parseInt(quantityElement.textContent);

      total += unitPrice * quantity;
    }
  });

  if (totalElement) {
    totalElement.textContent = `${total} $`;
  }
}

// 1. Bouton "+"
plusButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const quantitySpan = btn.parentElement.querySelector('.quantity');
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    updateTotalPrice();
  });
});

// 2. Bouton "-"
minusButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const quantitySpan = btn.parentElement.querySelector('.quantity');
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
      updateTotalPrice();
    }
  });
});

// 3. Bouton Supprimer (poubelle)
deleteButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Supprime le bloc parent qui contient la .card
    const cardWrapper = btn.closest('.card').parentElement;
    cardWrapper.remove();
    updateTotalPrice();
  });
});

// 4. Bouton J'aime (cœur)
heartButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.style.color = btn.style.color === 'red' ? '' : 'red';
  });
});