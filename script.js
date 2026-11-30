// effectuer une demande au niveau du Serveur

fetch("https://jsonplaceholder.typicode.com/invalid-url")

/* le serveur répond directement par une Promise pas directement le donné,
    
    - effectuer un Test pour connaitre s'il y a une erreur et quel Erreur s'agit il?
    
*/

    // 1er .then mettre une fonction pour recevoir cette reponse
  .then(function (reponseVenantDuServeur) {
    if (!reponseVenantDuServeur.ok) {
      throw new Error("Error HTTP : " + reponseVenantDuServeur.status);
    }

    // retourner la reponse en fichier JSON ( Javascript Object Notation)
    return reponseVenantDuServeur.json();
  })

  // 2em .then lire la réponse obtenue de return par une fonction et l' afficher
  .then(function (data) {
    console.log(data);
  })

  // attraper si il y a une erreur lors de la requete 
  .catch(function (erreur) {
    console.log("Misy diso: " + erreur);
  });
