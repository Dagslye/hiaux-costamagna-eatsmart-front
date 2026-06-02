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


const API_URL = "http://localhost/robin-mathieu-api-eatsmart/articles";


async function fetchMenu(): Promise<Plat[]> {

  const response = await fetch(API_URL);
  
  const data: ArticleAPI[] = await response.json();

  // Transformation (Mapping) pour nettoyer les données
  return data.map(art => ({
    id: parseInt(art.id_article),
    nom: art.nom,
    prix: parseFloat(art.prix),
    description: art.description
  }));

  return []; // On retourne un tableau vide pour éviter de faire planter l'affichage  
}

const API_URL2 = "https://jsonplaceholder.typicode.com/todos/1";

async function fetchTodos(): Promise<todosAPI> {

  const response = await fetch(API_URL2);
  
  const data: todosAPI = await response.json();

  return data;
}

function bonPlan (prix: number): string {
  if (prix < 10) {
    return "🔥 Bon Plan";
  }
  return "";
}


async function init() {

  const menu = await fetchMenu();
  console.log(menu);
  const todo = await fetchTodos();

  const appDiv = document.querySelector<HTMLDivElement>('#app');

 
  if (appDiv) {
    appDiv.innerHTML = `
    <header>
      <h1>EatSmart - Carte du restaurant ( ${menu.length} plats)</h1>
    </header>
    <div>Message du jour : ${todo.title}</div>
    <main class="menu-container">
      ${menu.map(p => {
        return `
          <div class="card">
            <h3>${p.nom}</h3>
            <p>${p.description}</p>
            <p><strong>Prix : ${p.prix}€</strong></p>
            <p><strong>${bonPlan(p.prix)}</strong></p>
          </div>
        `; 
      }).join('') 
      }
    </main>
  `;
  }
}

init();