# 🏏 Street Cricket Tournament – Points Table

A responsive web application that displays a street cricket tournament points table based on match results stored in a separate JSON file.

Users can enter their nickname, select their favourite team, and view the tournament standings with their selected team highlighted.

## 🚀 Features

- **Dynamic Points Table:** Automatically calculates team statistics from match data.
- **Match Statistics:** Displays matches played, wins, losses, ties, points, and run difference.
- **Automatic Ranking:** Sorts teams by:
  1. Points (descending)
  2. Run difference (descending)
  3. Team name (alphabetical order)
- **Match Results:** Displays individual match scores.
- **Incomplete Match Handling:** Matches with missing scores are marked as "No Data" and excluded from points calculations.
- **Teams Without Matches:** Teams that have not played any matches display "No Data" in the points table.
- **Welcome Popup:** A two-step popup collects the visitor's nickname and favourite team.
- **Local Storage:** Saves the nickname and favourite team in the browser using `localStorage`.
- **Favourite Team Highlight:** Highlights the visitor's selected team in the points table.
- **Responsive Design:** Supports desktop and mobile screens.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- JSON
- Browser Local Storage

No frameworks, backend services, or paid APIs are used.

## 📁 Project Structure

```text
street-cricket/
│
├── index.html       # Application structure
├── style.css        # Styling and responsive design
├── script.js        # Tournament calculations and UI logic
├── matches.json     # Match results and team data
└── README.md        # Project documentation
```

## ⚙️ How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/moluguri777-maker/street-cricket-tournament.git
   ```

2. Open the project folder in Visual Studio Code.

3. Install the **Live Server** extension if it is not already installed.

4. Right-click `index.html` and select **Open with Live Server**.

5. The application will open in your browser.

**Note:** Run the project using a local development server because the application fetches match data from `matches.json`.

## 🏆 Points Calculation

The points table follows these rules:

| Match Result | Points |
|---|---:|
| Win | 2 |
| Tie | 1 |
| Loss | 0 |

**Run Difference:**

```text
Run Difference = Total Runs Scored - Total Runs Conceded
```

Teams are ranked using points first, followed by run difference and alphabetical team name.

## 📊 Match Data

All team names and match results are maintained in `matches.json`.

The JSON file contains:

- Five teams, including one team that has not played any matches.
- Eight match records.
- One incomplete match with a missing score.

The incomplete match uses a `null` value for the missing score. It is displayed as "No Data" and excluded from all team statistics.

The application fetches match data from `matches.json` whenever the page loads. Updating the JSON file automatically updates the match results and points table on the next page load, without requiring changes to the JavaScript calculation logic.

## 🤖 AI Tools Used

**ChatGPT**

Used as an assistance tool during development for:

- Understanding and debugging JavaScript logic.
- Implementing the points table and sorting functionality.
- Improving the responsive design.
- Implementing the welcome popup and local storage functionality.
- Reviewing and testing edge cases.

The project was implemented using HTML, CSS, and vanilla JavaScript.

## 🧪 Self-Check and Fix

During testing, I checked the incomplete match scenario.

Initially, the incomplete match needed special handling to ensure that missing scores were not treated as zero.

**Fix:** I added a condition to check whether either score is `null`. Such matches are excluded from the points calculations and displayed separately with a "No Data" status.

I also tested the team with no matches to ensure its statistics display "No Data" instead of incorrect numerical values.

## 📱 Responsive Design

The application uses CSS media queries to adapt to smaller screens. The points table supports horizontal scrolling on mobile devices, while match result cards adjust to the available screen width.

## 👩‍💻 Author

**Moluguri Pranitha **

B.Tech – Engineering Physics, IIT Patna (2022–2026)
