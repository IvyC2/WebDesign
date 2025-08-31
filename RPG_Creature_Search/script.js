function search() {
   var userInput = document.getElementById("search-input").value;

   console.log(userInput);
   fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${userInput}`)
       .then((res) => res.json())
       .then((data) => {
           var creatureInfo = data;
           console.log(creatureInfo);

           // 
           document.getElementById("creature-name").innerHTML = `Name: ${creatureInfo.name.toUpperCase()}`;
           document.getElementById("creature-id").innerHTML = `# ${creatureInfo.id}`;
           document.getElementById("weight").innerHTML = `Weight: ${creatureInfo.weight}`;
           document.getElementById("height").innerHTML = `Height: ${creatureInfo.height}`;


           var typesContainer = document.getElementById("types");
           typesContainer.innerHTML = "";

           data.types.forEach(typeObj => {
               var typeElement = document.createElement("div");
               typeElement.innerHTML = typeObj.name.toUpperCase();
               typesContainer.appendChild(typeElement);
           });

           // 
           var statsArray = creatureInfo.stats;
           statsArray.forEach(stat => {
               document.getElementById(stat.name).innerHTML = stat.base_stat;
           });

           // 
           document.getElementById("special-name").innerHTML = creatureInfo.special.name;
           document.getElementById("special-description").innerHTML = creatureInfo.special.description;

           // 
           document.getElementById("search-input").value = "";


       })
       .catch((err) => {
           alert("Creature not found");
       });
}