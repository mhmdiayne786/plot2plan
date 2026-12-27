document.addEventListener("DOMContentLoaded", function () {

```
let selectedExteriorPrice = 0;
let selectedExteriorName = "";

const savedHouseData = localStorage.getItem(
    "plot2planHouseData"
);

let houseData = {};

if (savedHouseData) {
    houseData = JSON.parse(savedHouseData);
}

const baseHouseCost =
    Number(houseData.houseCost) || 0;


// Show selected house details

const houseSummary =
    document.getElementById("houseSummary");

if (houseSummary) {

    houseSummary.textContent =
        "Plot: " +
        (houseData.plotSize || "Not selected") +
        " | " +
        (houseData.bhk || "0") +
        " BHK | " +
        (houseData.floors || "0") +
        " Floor(s)";
}


// Show base house cost

const houseCost =
    document.getElementById("houseCost");

if (houseCost) {

    houseCost.textContent =
        "Base House Cost: ₹" +
        baseHouseCost.toLocaleString("en-IN");
}


// Select exterior design

window.selectExterior = function (button) {

    const card =
        button.closest(".design-card");

    selectedExteriorName =
        card.dataset.name;

    selectedExteriorPrice =
        Number(card.dataset.price);


    // Remove selected style from all cards

    document
        .querySelectorAll(".design-card")
        .forEach(function (designCard) {

            designCard.classList.remove(
                "selected"
            );

            const cardButton =
                designCard.querySelector(
                    "button"
                );

            cardButton.textContent =
                "Select Design";
        });


    // Add selected style

    card.classList.add("selected");

    button.textContent =
        "Selected ✓";


    // Show selected design

    document.getElementById(
        "selectedDesign"
    ).textContent =
        selectedExteriorName +
        " selected. Added cost: ₹" +
        selectedExteriorPrice
            .toLocaleString("en-IN");


    // Update total cost

    const updatedTotal =
        baseHouseCost +
        selectedExteriorPrice;


    document.getElementById(
        "updatedCost"
    ).textContent =
        "Total: ₹" +
        updatedTotal
            .toLocaleString("en-IN");
};


// Continue to Interior page

window.continueToInterior = function () {

    if (!selectedExteriorName) {

        alert(
            "Please select an exterior design first."
        );

        return;
    }


    const finalCost =
        baseHouseCost +
        selectedExteriorPrice;


    const exteriorData = {

        name:
            selectedExteriorName,

        price:
            selectedExteriorPrice,

        totalCost:
            finalCost

    };


    localStorage.setItem(
        "plot2planExteriorData",
        JSON.stringify(exteriorData)
    );


    window.location.href =
        "/interior";
};
```

});
