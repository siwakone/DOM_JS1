// Structure de données pour simuler le panier (similaire à $_SESSION dans PHP)
let panier = {
    articles: [
        { id: 1, nom: "Mangue", prix: 1500, quantite: 1 },
        { id: 2, nom: "Arrachide", prix: 2500, quantite: 1 },
        { id: 3, nom: "aubergine", prix: 4000, quantite: 1 },
        { id: 4, nom: "Tomate", prix: 8000, quantite: 1 },
        { id: 5, nom: "Viande de Boeuf", prix: 3000, quantite: 1 },
    ]
};

// Fonction pour mettre à jour l'affichage du panier
function afficherPanier() {
    const panierContainer = document.getElementById('panier-articles');
    panierContainer.innerHTML = ''; // Efface le contenu actuel

    panier.articles.forEach(article => {
        const articleElement = document.createElement('div');
        articleElement.innerHTML = `
            <div>
                <h2>${article.nom}</h2>
                <p>Prix : F CFA ${article.prix.toFixed(2)}</p>
                <p>Quantité :
                    <button onclick="changerQuantite(${article.id}, -1)">-</button>
                    <input type="number" value="${article.quantite}" min="0" onchange="changerQuantite(${article.id}, 0)">
                    <button onclick="changerQuantite(${article.id}, 1)">+</button>
                </p>
                <button onclick="retirerArticle(${article.id})">Retirer</button>
            </div>
        `;
        panierContainer.appendChild(articleElement);
    });
    mettreAJourTotal();
}

// Fonction pour modifier la quantité d'un article
function changerQuantite(articleId, delta) {
    const article = panier.articles.find(item => item.id === articleId);
    if (article) {
        if (delta === 0) {
            // L'entrée est directement mise à jour par l'utilisateur
            const quantiteInput = document.querySelector(`input[type="number"][onchange*="${articleId}"]`).value;
            article.quantite = parseInt(quantiteInput);
        } else {
            article.quantite += delta;
        }

        if (article.quantite < 0) {
            article.quantite = 0;
        }
        
        if (article.quantite === 0) {
            retirerArticle(articleId);
        } else {
            afficherPanier();
        }
    }
}

// Fonction pour retirer un article du panier
function retirerArticle(articleId) {
    panier.articles = panier.articles.filter(item => item.id !== articleId);
    afficherPanier();
}

// Fonction pour calculer et afficher le total
function mettreAJourTotal() {
    let total = 0;
    panier.articles.forEach(article => {
        total += article.prix * article.quantite;
    });
    document.getElementById('montant-total').textContent = total.toFixed(2);
}

// Initialiser le panier au chargement de la page
afficherPanier();



