// // 1. LECTURE (Sélection des éléments)
// const input = document.querySelector('#taskInput');
// const btn = document.querySelector('#addBtn');
// const list = document.querySelector('#taskList');

// btn.addEventListener('click', () => {
//     if (input.value === "") return;

//     // 2. CRÉATION d'un nouvel élément
//     const li = document.createElement('li');
    
//     // 3. MISE À JOUR (Contenu et Style)
//     li.textContent = input.value; 
//     li.style.cursor = "pointer";

//     // Ajouter un bouton de suppression à côté
//     const deleteBtn = document.createElement('button');
//     deleteBtn.textContent = "X";
    
//     // 4. SUPPRESSION
//     deleteBtn.onclick = () => {
//         li.remove(); // Supprime l'élément du DOM
//     };

//     li.appendChild(deleteBtn);
//     list.appendChild(li);
//     input.value = ""; // Réinitialise l'input

//     input.addEventListener('keypress',(e) =>{
//         if (e.key ==='Enter') 
//             btn.click();
//     })
// });

async function chargerUtilisateurs() {
    try {
        const reponse = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // On vérifie si la requête a réussi
        if (!reponse.ok) throw new Error("Erreur de connexion");

        const utilisateurs = await reponse.json(); 

        const liste = document.getElementById('apilist'); 
        utilisateurs.forEach(user => {
            const li = document.createElement('li');
            li.textContent = `Utilisateur : ${user.name}`;
            li.style.color = "blue";
            liste.appendChild(li);
        });
    } catch (erreur) {
        console.error("Erreur détectée :", erreur);
    }
}
chargerUtilisateurs();

           