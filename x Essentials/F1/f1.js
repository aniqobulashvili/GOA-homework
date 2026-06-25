document.addEventListener("DOMContentLoaded", () => {
    fetchDriverStandings();
});

async function fetchDriverStandings() {
    const tableBody = document.querySelector("tbody");
    const apiUrl = "https://ergast.com/api/f1/current/driverStandings.json";

    try {
        tableBody.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-zinc-500">Loading live paddock data...</td></tr>`;

        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Network response was not ok");
        
        const data = await response.json();
        const standings = data.MRData.StandingsTable.StandingsLists[0].DriverStandings;

        tableBody.innerHTML = "";

        standings.slice(0, 5).forEach(driverData => {
            const pos = driverData.position;
            const driverName = `${driverData.Driver.givenName} ${driverData.Driver.familyName}`;
            const team = driverData.Constructors[0].name;
            const points = driverData.points;

            const row = document.createElement("tr");
            row.className = "hover:bg-zinc-900/50 transition border-b border-zinc-800/30";
            row.innerHTML = `
                <td class="py-3.5 font-bold ${pos == '1' ? 'text-red-500' : 'text-zinc-400'}">${pos}</td>
                <td class="py-3.5 font-bold">${driverName}</td>
                <td class="py-3.5 text-zinc-400">${team}</td>
                <td class="py-3.5 font-mono font-bold text-right">${points}</td>
            `;
            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Error fetching live standings:", error);
        tableBody.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-red-500/80">Failed to load live standings. Using backup cache.</td></tr>`;
    }
}