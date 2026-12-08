    function calculatePointsTable(data){
            let stats = {};


            data.teams.forEach((team) => {
                stats[team] = {
                matchesPlayed : 0,
                won : 0,
                lost : 0,
                tied : 0,
                points : 0,
                runsScored : 0,
                runsConceded : 0
                };

            });

            data.matches.forEach((match) =>{
                if(match.score1 === null || match.score2 === null){
                    return;
                }

                stats[match.team1].matchesPlayed++;
                stats[match.team2].matchesPlayed++;

                stats[match.team1].runsScored += match.score1;
                stats[match.team1].runsConceded += match.score2;

                stats[match.team2].runsScored += match.score2;
                stats[match.team2].runsConceded += match.score1;

                if(match.score1 > match.score2){
                    stats[match.team1].won++;
                    stats[match.team2].lost++;

                    stats[match.team1].points += 2;

                }else if(match.score2 > match.score1){
                    stats[match.team2].won++;
                    stats[match.team1].lost++;

                    stats[match.team2].points += 2;
                }else{
                    stats[match.team1].tied++;
                    stats[match.team2].tied++;

                    stats[match.team1].points += 1;
                    stats[match.team2].points += 1;
                }                
            })

            data.teams.forEach((team) =>{

                stats[team].runDifference = stats[team].runsScored - stats[team].runsConceded;
            })

            const sortedTeams = Object.entries(stats);

            sortedTeams.sort((a,b) =>{
                if(a[1].points !== b[1].points){
                    return b[1].points - a[1].points;
                }

                if(a[1].runDifference !== b[1].runDifference){
                    return b[1].runDifference - a[1].runDifference;
                }
                
                return a[0].localeCompare(b[0]);

            })

            return sortedTeams;
        }


function displayPointsTable(sortedTeams, favouriteTeam) {

    const tableBody = document.getElementById("pointsTableBody");

    tableBody.innerHTML = "";

    sortedTeams.forEach(([teamName, stats]) => {

        const row = document.createElement("tr");

        if (teamName === favouriteTeam) {
            row.classList.add("favourite-team");
        }

        // Team name
        const teamCell = document.createElement("td");
        teamCell.textContent = teamName;
        row.appendChild(teamCell);

        // Check whether the team has played any matches
        if (stats.matchesPlayed === 0) {

            for (let i = 0; i < 6; i++) {
                const cell = document.createElement("td");
                cell.textContent = "No data";
                row.appendChild(cell);
            }

        } else {

            const values = [
                stats.matchesPlayed,
                stats.won,
                stats.lost,
                stats.tied,
                stats.points,
                stats.runDifference
            ];

            values.forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        }

        tableBody.appendChild(row);

    });

}


function displayMatchResults(matches) {

    const container = document.getElementById("matchResultsContainer");

    container.innerHTML = "";

    matches.forEach((match) => {

        const card = document.createElement("div");
        card.classList.add("match-card");

        const title = document.createElement("h3");
        title.textContent = `Match ${match.matchId}`;

        const teams = document.createElement("p");
        teams.textContent = `${match.team1} vs ${match.team2}`;

        const score = document.createElement("p");

        if (match.score1 === null || match.score2 === null) {

            score.textContent = "No Data";
            score.classList.add("no-data");

        } else {

            score.textContent = `${match.score1} - ${match.score2}`;
            score.classList.add("match-score");

        }

        card.appendChild(title);
        card.appendChild(teams);
        card.appendChild(score);

        container.appendChild(card);

    });
}




function setupWelcomePopup(teams, sortedTeams) {

    const modal = document.getElementById("welcomeModal");

    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");

    const nicknameInput = document.getElementById("nickname");
    const teamSelect = document.getElementById("favouriteTeam");

    const continueBtn = document.getElementById("continueBtn");
    const finishBtn = document.getElementById("finishBtn");

    // Populate favourite team dropdown
    teams.forEach((team) => {
        const option = document.createElement("option");
        option.value = team;
        option.textContent = team;

        teamSelect.appendChild(option);
    });

    // Check whether visitor has already saved preferences
    const savedNickname = localStorage.getItem("nickname");
    const savedTeam = localStorage.getItem("favouriteTeam");

    if (savedNickname && teams.includes(savedTeam)) {
        modal.classList.add("hidden");
        displayPointsTable(sortedTeams, savedTeam);
        return;
    }

    // Step 1: Continue
    continueBtn.addEventListener("click", () => {

        const nickname = nicknameInput.value.trim();

        if (!nickname) {
            alert("Please enter your nickname!");
            return;
        }

        localStorage.setItem("nickname", nickname);

        step1.classList.add("hidden");
        step2.classList.remove("hidden");

    });

    // Step 2: Finish
    finishBtn.addEventListener("click", () => {

        const favouriteTeam = teamSelect.value;

        if (!favouriteTeam) {
            alert("Please select your favourite team!");
            return;
        }

        localStorage.setItem("favouriteTeam", favouriteTeam);

        modal.classList.add("hidden");

        displayPointsTable(sortedTeams, favouriteTeam);

    });

}

   


    async function loadMatches() {

    try{
        const response = await fetch("matches.json");

        if(!response.ok){
            throw new Error("Failed to load match data")
        }

        const data = await response.json(); 

        const table = calculatePointsTable(data);

        setupWelcomePopup(data.teams, table);

        displayMatchResults(data.matches);

        console.log(table)

        console.log(data);
    }catch(error){
         console.log("Error:", error);
    }
    

}

loadMatches();