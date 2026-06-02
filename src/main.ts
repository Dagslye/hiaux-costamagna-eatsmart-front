import './style.css'


interface todosAPI {
  userId: string;
  id: string;
  title: string;
  completed: string;
}

interface ArticleAPI {
  id_article: string;
  nom: string;
  prix: string;
  description: string;
  id_categorie: string;
}

interface Plat {
  id: number;
  nom: string;
  prix: number;
  description: string;
}

// Représente un article dans le panier avec sa quantité
interface PanierItem {
  plat: Plat;
  quantite: number;
}

const API_URL = "http://localhost/robin-mathieu-api-eatsmart/articles";

// Le panier : tableau vide au départ
let panier: PanierItem[] = [];


async function fetchMenu(): Promise<Plat[]> {
  const response = await fetch(API_URL);
  const data: ArticleAPI[] = await response.json();

  return data.map(art => ({
    id: parseInt(art.id_article),
    nom: art.nom,
    prix: parseFloat(art.prix),
    description: art.description
  }));
}

const API_URL2 = "https://jsonplaceholder.typicode.com/todos/1";

async function fetchTodos(): Promise<todosAPI> {
  const response = await fetch(API_URL2);
  const data: todosAPI = await response.json();
  return data;
}

function bonPlan(prix: number): string {
  if (prix < 10) {
    return "🔥 Bon Plan";
  }
  return "";
}

// Ajoute un plat au panier
// Si le plat est déjà dans le panier, on augmente juste la quantité
// Sinon on l'ajoute avec quantite = 1
function ajouterAuPanier(plat: Plat): void {
  const existant = panier.find(item => item.plat.id === plat.id);
  if (existant) {
    existant.quantite++;
  } else {
    panier.push({ plat: plat, quantite: 1 });
  }

  // Besoin n°3 : afficher l'état du panier dans la console après chaque clic
  console.log(panier);

  // Besoin n°6 : mettre à jour l'affichage du panier dans l'UI
  afficherPanier();
}

// Besoin n°6 & 7 : met à jour le contenu du panier dans l'UI après chaque ajout
function afficherPanier(): void {
  const cartItems = document.querySelector<HTMLDivElement>('#cart-items');
  const totalPrix = document.querySelector<HTMLSpanElement>('#total-prix');

  if (!cartItems || !totalPrix) return;

  if (panier.length === 0) {
    cartItems.innerHTML = `<p>Votre panier est vide</p>`;
    totalPrix.textContent = "0.00";
    return;
  }

  // Affiche chaque ligne du panier avec la classe cart-item
  cartItems.innerHTML = panier.map(item => `
    <div class="cart-item">
      <span>${item.plat.nom} x${item.quantite}</span>
      <span>${(item.plat.prix * item.quantite).toFixed(2)}€</span>
    </div>
  `).join('');

  // Besoin n°7 : calcule et affiche le total avec 2 chiffres après la virgule
  const total = panier.reduce((acc, item) => acc + item.plat.prix * item.quantite, 0);
  totalPrix.textContent = total.toFixed(2);
}


async function init() {

  const menu = await fetchMenu();
  console.log(menu);
  const todo = await fetchTodos();

  const appDiv = document.querySelector<HTMLDivElement>('#app');

  if (appDiv) {
    // ETAPE A : on injecte le HTML
    appDiv.innerHTML = `
    <header>
      <h1>EatSmart - Carte du restaurant ( ${menu.length} plats)</h1>
    </header>
    <div>Message du jour : ${todo.title}</div>

    <div class="content-wrapper">
      <main class="menu-container">
        ${menu.map((p, index) => {
          return `
            <div class="card">
              <h3>${p.nom}</h3>
              <p>${p.description}</p>
              <p><strong>Prix : ${p.prix}€</strong></p>
              <p><strong>${bonPlan(p.prix)}</strong></p>
              <button class="btn-order" data-index="${index}">Ajouter</button>
            </div>
          `;
        }).join('')}
      </main>

      <aside class="cart-container">
        <h2>Votre Panier</h2>
        <div id="cart-items">
          <p>Votre panier est vide</p>
        </div>
        <hr>
        <div class="cart-total">
          <strong>Total : <span id="total-prix">0.00</span>€</strong>
        </div>
      </aside>
    </div>
  `;

    // ETAPE B : maintenant que les boutons existent, on attache les listeners
    // Besoin n°1 & 2 : récupère tous les boutons btn-order et attache un écouteur de clic
    const tousLesBoutons = document.querySelectorAll<HTMLButtonElement>('.btn-order');

    tousLesBoutons.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        // Besoin n°2 : affiche l'index et le nom du plat dans la console
        console.log(`Bouton n°${index} cliqué ! Plat : ${menu[index].nom}`);

        // Ajoute le plat au panier via l'index du bouton
        ajouterAuPanier(menu[index]);
      });
    });
  }
}

init();
