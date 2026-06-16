function calculateBMI() {

    const height =
        parseFloat(
            document.getElementById("height").value
        );

    const weight =
        parseFloat(
            document.getElementById("weight").value
        );

    if (!height || !weight) {

        document.getElementById("bmiResult").innerText =
            "Please enter valid values";

        return;
    }

    const bmi =
        weight /
        ((height / 100) * (height / 100));

    let category = "";

    if (bmi < 18.5)
        category = "Underweight";
    else if (bmi < 25)
        category = "Normal";
    else if (bmi < 30)
        category = "Overweight";
    else
        category = "Obese";

    document.getElementById("bmiResult").innerText =
        `BMI: ${bmi.toFixed(1)} (${category})`;
}