//-----VARIABLES-----

//Array for save the exactly players of all the array to later use it in variables
let players = [];

//Pagination variables
let currentPage = 0;
let perPage = 50;

//-----CODE-----

loadPlayers()




//-----EVENTS------

/**
 * Event make to filter the search for the navbar
 */
const input = document.getElementById('navBar');
input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        searchPlayers();
    }
});

const button = document.getElementById('sendButton');
button.addEventListener('click', function () {
    searchPlayers();
});

/**
 * Event to paginate for how many players from 10 o 100, we want to see in the page
 */

const paginator = document.getElementById('perPage')
paginator.addEventListener('change', function () {

    perPage = parseInt(paginator.value)
    currentPage = 0
    printPlayers(players)
})

/**
 * Events to make the button page funcitonal
 */

const nextBtn = document.getElementById('nextBtn')
nextBtn.addEventListener('click', function () {
    const totalPages = Math.ceil(players.length / perPage);
    if (currentPage < totalPages - 1) {
        currentPage++;
        printPlayers(players);
    } else {
        alert("NO MORE DATA PLAYERS");
    }
    window.scrollTo(0, 0);
})

const prevBtn = document.getElementById('prevBtn')
prevBtn.addEventListener('click', function () {
    if (currentPage > 0) {

        currentPage--
        printPlayers(players);
    }
    else {
        alert("NO MORE DATA PLAYERS");

    }
    window.scrollTo(0, 0);

})


/**
 * Eevent to appear suggestions in the input for players
 */

const divSuggestions = document.getElementById('suggestions')

//The event is on the input because the action is there not in the div

input.addEventListener('input', function () {
    const value = input.value

    const results = players.filter(player => player.short_name.toLowerCase().includes(input.value.toLowerCase()))

    //For each result sliced, we add a new div with a template of his name, overall and potential
    //and we append to the div suggestions

    divSuggestions.innerHTML = '';

    // If no results show a message, else show the 5 first results

    if (results.length === 0) {

        const notFoundMessage = document.createElement('p');
        notFoundMessage.textContent = 'No players with that name, please search another';
        divSuggestions.appendChild(notFoundMessage);

    } else {

        //For each result sliced, we add a new div with a template of his name, overall and potential
        //and we append to the div suggestions

        results.slice(0, 5).forEach(result => {
            const playerDiv = document.createElement('div');
            playerDiv.textContent = `${result.short_name} - ${result.overall} - ${result.potential}`;

            // father add child 
            divSuggestions.appendChild(playerDiv);

            /**
            * Event for each player(row) in the suggestions div redirect to his own view
            */
            playerDiv.addEventListener('click', function () {
                //in local storage we save all the data player json to a zip string and later in the
                //html he JSON.parse to unzip it and have acces to all his data
                localStorage.setItem('player', JSON.stringify(result));
                window.location.href = './player.html';
            });
        });
    }
});

/**
 * Event to make the clear button of the view functional
 */
const clearBtn = document.getElementById('clearBtn')

clearBtn.addEventListener('click', function () {

    //When it clicks we print another time all the players, we clean the navbar
    //we hide the button and clena the suggestions div
    printPlayers(players)
    document.getElementById('navBar').value = ''
    clearBtn.style.display = 'none'
    divSuggestions.innerHTML = ''


})

/**
 * Event to the button apply to send the filters 
 */
const filterBtn = document.getElementById('filterBtn')
filterBtn.addEventListener('click', function () {
    filterPlayers()
})

const filterClearBtn = document.getElementById('filterClearBtn')
filterClearBtn.addEventListener('click', function(){
    window.location.reload();
})





//-----FUNCTIONS-----

//---MAIN FUNCTIONS---

async function loadPlayers(params) {
    //For better practice we are going to use await/async functions

    //Async -> say to the function that can wait data asynchronus
    //Await -> promise, when you receive that data go to the next line also wait

    //we save in variables all the awaits
    const response = await fetch('../modocarrera.json');

    //we say that the data is the response in json format
    const data = await response.json()

    //whent all the awaits finish we do the same like in .then()

    //we fill the let variable of players with data const to later use it
    players = data;
    printPlayers(data);

    //Call function to complete all the filter

    //Position filter better auto for the positions we want.

    fillFilters('filterLeague', 'league_name');
    fillFilters('filterNation', 'nationality_name');
    fillFilters('filterClub', 'club_name');
    fillFilters('filterOverall', 'overall');
    fillFilters('filterValue', 'value_eur');
    fillFilters('filterPotential', 'potential');

}
/**
 * Receive all the data and make the HTML elements with he data JSON(with filter or without)
 * @param {*} dataPlayers we have two possibilites to receive one all the players or the players filtered
 */
function printPlayers(dataPlayers) {
    const tbody = document.getElementById("players");

    //We clean the html because if we have been looking and later we want to search name it's going to fail
    tbody.innerHTML = '';

    //Operation to say that how  player is in that startPage
    const startPage = currentPage * perPage;

    //We order the players by her overall, if the - appears negative it's one position more
    dataPlayers.sort((a, b) => b.overall - a.overall);


    //Slice the result with (numPage, nunnmmPage + 20) for example to make the 21 to 40 players
    //that will appear
    dataPlayers.slice(startPage, startPage + perPage).forEach(player => {

        //We create a const to save the data of the player and later push up to his place

        //--REMINDER FOR ME--
        //documnet.AAA to  put it in the doc tbody


        const row = document.createElement('tr')


        //IMG

        //Now i'm not gonna to put the player photo because soFifa is blocking me, I am inestigating more

        //We create an img const because is an element in other element 

        //const photoTd = document.createElement("td");
        //const img = document.createElement("img");

        //We asign the json img to the table

        //img.src = player.player_face_url.replace(".png", ".webp");;

        //--SYNTAX--ELEMENT.CHILD(CHILD)
        //photoTd.appendChild(img);


        //CLUB NAME
        const clubNameTd = document.createElement("td");
        clubNameTd.textContent = player.club_name;
        // NAME
        const nameTd = document.createElement("td");
        nameTd.textContent = player.short_name;
        nameTd.title = "Name";

        //POSITION
        const positionTd = document.createElement("td");
        positionTd.textContent = player.player_positions;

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

        row.appendChild(clubNameTd);
        row.appendChild(nameTd);
        row.appendChild(positionTd);
        row.appendChild(ageTd);
        row.appendChild(overallTd);
        row.appendChild(potentialTd);

        tbody.appendChild(row);

        /**
         * Event for each player(row) redirect to his own iew
         */
        row.addEventListener('click', function () {
            //in local storage we save all the data player json to a zip string and later in the
            //html he JSON.parse to unzip it and have acces to all his data
            localStorage.setItem('player', JSON.stringify(player));
            window.location.href = './player.html';
        });

    })



}
//---FUNCTIONS FOR ONE THING---
/**
 * We save the value of the search and we filter with .includes because we only want that players
 */
function searchPlayers() {

    //if the search bar is empty don't appear nothing
    if (search === '') return;

    divSuggestions.innerHTML = '';
    const search = document.getElementById('navBar').value;

    const results = players.filter(player => player.short_name.toLowerCase().includes(search.toLowerCase()));

    currentPage = 0;
    if (results.length === 0) {
        alert('No players found, try another name');
        printPlayers(players);
    } else {
        printPlayers(results);
        document.getElementById('clearBtn').style.display = 'block'


    }
    document.getElementById('navBar').value = '';
}
//---FILTER FUNCTIONS---

function filterPlayers() {
    let filteredPlayers = players
    console.log(filteredPlayers)


    const filterPosition = document.getElementById('filterPosition').value.trim()
    const filterNationality = document.getElementById('filterNation').value.trim()
    const filterLeague = document.getElementById('filterLeague').value.trim()
    const filterClub = document.getElementById('filterClub').value.trim()
    const filterOverall = document.getElementById('filterOverall').value.trim()
    const filterValue = document.getElementById('filterValue').value.trim()
    const filterPotential = document.getElementById('filterPotential').value.trim()



    //if the filter is not empty, we search in the filteredPlayers the players that in his positions include the one we filter
    if (filterPosition != '') filteredPlayers = filteredPlayers.filter(player => player.player_positions.includes(filterPosition))
    if (filterNationality != '') filteredPlayers = filteredPlayers.filter(player => player.nationality_name.includes(filterNationality))
    if (filterLeague != '') filteredPlayers = filteredPlayers.filter(player => player.league_name.includes(filterLeague))
    if (filterClub != '') filteredPlayers = filteredPlayers.filter(player => player.club_name.includes(filterClub))

    //with parseInt to indicate that the string is a number    
    if (filterOverall != '') filteredPlayers = filteredPlayers.filter(player => player.overall === parseInt(filterOverall))
    if (filterValue != '') filteredPlayers = filteredPlayers.filter(player => player.value_eur === parseInt(filterValue))
    if (filterPotential != '') filteredPlayers = filteredPlayers.filter(player => player.potential === parseInt(filterPotential))

    printPlayers(filteredPlayers)
}

function fillFilters(selectId, field) {
    //We have to create a map set and ... (cast)
    //Map -> generate and array for all the players and return the field(param)
    //Set -> look in the array and generate and iterable set with the non-repeated things
    // ... (cast) -> to make the iterable set to an array for manipulate it

    const values = [...new Set(players.map(player => player[field]))];

    values.forEach(value => {
        //for each value we create and option and with the select id of the filter
        //we say the value is that and it have to appear this name for later filter

        const option = document.createElement('option')
        option.value = value
        option.textContent = value

        document.getElementById(selectId).appendChild(option)
    });


}

