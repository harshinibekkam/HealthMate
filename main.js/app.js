console.log("✅ HealthMate App Loaded");

// Load saved data
let waterIntake = Number(localStorage.getItem("waterIntake")) || 0;
let dailyGoal = Number(localStorage.getItem("dailyGoal")) || 2000;

let history =
    JSON.parse(localStorage.getItem("waterHistory")) || [];

// Load page
window.addEventListener("load", () => {

    document.getElementById("dailyGoal").value = dailyGoal;

    updateUI();
    loadHistory();
});

// Save Goal
function saveGoal() {

    const goal = Number(
        document.getElementById("dailyGoal").value
    );

    if (goal <= 0) {
        alert("Enter valid goal");
        return;
    }

    dailyGoal = goal;

    localStorage.setItem(
        "dailyGoal",
        dailyGoal
    );

    document.getElementById("goalDisplay").innerText =
        "✅ Goal: " + dailyGoal + " ml";

    updateUI();
}

// Add Water
function addWater(amount) {

    waterIntake += amount;

    localStorage.setItem(
        "waterIntake",
        waterIntake
    );

    // Save history
    history.push({
        amount: amount,
        time: new Date().toLocaleString()
    });

    localStorage.setItem(
        "waterHistory",
        JSON.stringify(history)
    );

    updateUI();
    loadHistory();
}

// Update UI
function updateUI() {

    document.getElementById("waterAmount").innerText =
        waterIntake + " ml";

    const percent =
        dailyGoal > 0
            ? Math.min(
                  Math.round(
                      (waterIntake / dailyGoal) * 100
                  ),
                  100
              )
            : 0;

    document.getElementById("progressBar").style.width =
        percent + "%";

    document.getElementById("progressText").innerText =
        percent + "% Completed";
}

// BMI Calculator
function calculateBMI() {

    const height =
        Number(document.getElementById("height").value) / 100;

    const weight =
        Number(document.getElementById("weight").value);

    if (!height || !weight) {
        alert("Enter height and weight");
        return;
    }

    const bmi =
        weight / (height * height);

    let status = "";

    if (bmi < 18.5)
        status = "Underweight";
    else if (bmi < 25)
        status = "Normal";
    else if (bmi < 30)
        status = "Overweight";
    else
        status = "Obese";

    document.getElementById("bmiResult").innerHTML =
        "BMI: " +
        bmi.toFixed(1) +
        " (" +
        status +
        ")";

    localStorage.setItem(
        "lastBMI",
        bmi.toFixed(1)
    );
}

// Load History
function loadHistory() {

    const historyList =
        document.getElementById("historyList");

    historyList.innerHTML = "";

    history
        .slice()
        .reverse()
        .forEach(item => {

            const li =
                document.createElement("li");

            li.textContent =
                item.amount +
                " ml - " +
                item.time;

            historyList.appendChild(li);
        });
}

// Reset Data
function resetData() {

    if (
        confirm(
            "Are you sure you want to reset all data?"
        )
    ) {

        localStorage.clear();

        location.reload();
    }
}