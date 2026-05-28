//CODE

loadPlayers()

//FUNCTIONS
function loadPlayers(){

    //We get the data from the json and we put it in an other json to manipulate the data and in data we have all the players
    fetch ('modocarrera.json')
    .then(response => response.json())
    .then(data =>{
        console.log("DEBUG TEST");
        //For better code we gonna make a function that print the players with that data
        printPlayers(data);
    })
}
function printPlayers(dataPlayers){
    const tbody = document.getElementById("players");

    dataPlayers.slice(0,50).forEach(player => {

        //We create a const to save the data of the player and later push up to his place

        //--REMINDER FOR ME--
        //documnet.AAA to  put it in the doc tbody

        const row = document.createElement('tr')

        //IMG

        //Now i'm not gonna to put the player photo because soFifa is blocking me, I am inestigating more

        //We create an img const because is an element in other element 
        const photoTd = document.createElement("td");
        const img = document.createElement("img");

        //We asign the json img to the table
        img.src = player.player_face_url.replace(".png", ".webp");;
        //ELEMENT.CHILD(CHILD)
        photoTd.appendChild(img);

        // NAME
        const nameTd = document.createElement("td");
        nameTd.textContent = player.short_name;
        nameTd.title = "Name";

        // AGE
        const ageTd = document.createElement("td");
        ageTd.textContent = player.age;

        // OVERALL
        const overallTd = document.createElement("td");
        overallTd.textContent = player.overall;

        // POTENTIAL
        const potentialTd = document.createElement("td");
        potentialTd.textContent = player.potential;
        
        //APEND CHILD TO THE ROW
         
        row.appendChild(photoTd);
        row.appendChild(nameTd);
        row.appendChild(ageTd);
        row.appendChild(overallTd);
        row.appendChild(potentialTd);

        tbody.appendChild(row);



        




})

}