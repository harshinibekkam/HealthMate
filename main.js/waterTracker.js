let waterIntake = 0;

const today = new Date().toISOString().split("T")[0];

// Daily Goal
let dailyGoal =
    Number(localStorage.getItem("dailyGoal")) || 3000;

// Load today's water intake
waterIntake =
    Number(localStorage.getItem(today)) || 0;

updateWaterDisplay();
loadHistory();

 const goalDisplay = document.getElementById("goalDisplay");

if (goalDisplay) {
    goalDisplay.innerText =
        "Goal: " + dailyGoal + " ml";
}
// Add water
function addWater(amount) {

    waterIntake += amount;

    localStorage.setItem(today, waterIntake);

    updateWaterDisplay();
    loadHistory();
}

// Save Goal
function saveGoal() {

    const goal =
        Number(document.getElementById("dailyGoal").value);

    if (goal > 0) {

        dailyGoal = goal;

        localStorage.setItem(
            "dailyGoal",
            dailyGoal
        );

        document.getElementById("goalDisplay").innerText =
            "✅ Goal Saved: "+ dailyGoal + " ml";

        updateWaterDisplay();
        alert("Goal saved successfully!");
    }
}

// Update UI
function updateWaterDisplay() {

    document.getElementById("waterAmount").innerText =
        waterIntake + " ml";

    const percentage =
        Math.min((waterIntake / dailyGoal) * 100, 100);

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").innerText =
        percentage.toFixed(0) + "% Completed";
}

// Load History
function loadHistory() {

    const historyList =
        document.getElementById("historyList");

    if (!historyList) return;

    historyList.innerHTML = "";

    Object.keys(localStorage)
        .filter(key => key.match(/^\d{4}-\d{2}-\d{2}$/))
        .sort()
        .reverse()
        .forEach(date => {

            const amount =
                localStorage.getItem(date);

            const li =
                document.createElement("li");

            li.textContent =
                `${date} - ${amount} ml`;

            historyList.appendChild(li);
        });
}