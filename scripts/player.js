//VARIABLES

//CODE
printPlayer()

//EVENTS

//FUNCTIONS
function printPlayer(){
    const player = JSON.parse(localStorage.getItem("player"));

// HEADER
document.getElementById('playerName').textContent = player.long_name;
document.getElementById('playerClub').textContent = player.club_name;

document.getElementById('playerOverall').textContent = player.overall;
document.getElementById('playerOverall').style.color = setColorStatus(player.overall);


document.getElementById('playerPotential').textContent = player.potential;
document.getElementById('playerPotential').style.color = setColorStatus(player.potential);
// INFO PLAYER
document.getElementById('playerPosition').textContent = player.player_positions;
document.getElementById('playerNationality').textContent = player.nationality_name;
document.getElementById('playerAge').textContent = player.age;
document.getElementById('playerLeague').textContent = player.league_name;

// VALUE & SALARY
document.getElementById('playerValue').textContent = player.value_eur + " €";
document.getElementById('playerSalary').textContent = player.wage_eur + " €";

// STATS
document.getElementById('numPace').textContent = player.pace;
document.getElementById('numPace').style.color = setColorStatus(player.pace);

document.getElementById('numShooting').textContent = player.shooting;
document.getElementById('numShooting').style.color = setColorStatus(player.shooting);

document.getElementById('numPassing').textContent = player.passing;
document.getElementById('numPassing').style.color = setColorStatus(player.passing);

document.getElementById('numDribbling').textContent = player.dribbling;
document.getElementById('numDribbling').style.color = setColorStatus(player.dribbling);

document.getElementById('numDefending').textContent = player.defending;
document.getElementById('numDefending').style.color = setColorStatus(player.defending);

document.getElementById('numPhysical').textContent = player.physic;
document.getElementById('numPhysical').style.color = setColorStatus(player.physic);
}
function setColorStatus(value) {
    if (value < 50) return "red";
    if (value < 65) return "orange";
    if (value < 75) return "yellow";
    if (value < 85) return "lightgreen";
    return "green";
}


    
