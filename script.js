fetch("https://jsonplaceholder.typicode.com/invalid-url")
  .then(function (reponseVenantDuServeur) {
    if (!reponseVenantDuServeur.ok) {
      throw new Error("Error HTTP : " + reponseVenantDuServeur.status);
    }
    return reponseVenantDuServeur.json();
  })
  .then(function (data) {
    console.log(data);
  })
  .catch(function (erreur) {
    console.log("Misy diso: " + erreur);
  });
