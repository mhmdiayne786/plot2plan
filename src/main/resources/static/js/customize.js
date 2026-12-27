document.addEventListener("DOMContentLoaded", function () {

```
const exteriorButton =
    document.getElementById("exteriorButton");

if (exteriorButton === null) {
    alert("Button was not found. Check the button ID.");
    return;
}

exteriorButton.addEventListener("click", function () {

    const costElement =
        document.getElementById("totalCost");

    let houseCost = 5000000;

    if (costElement !== null) {

        const onlyNumbers =
            costElement.textContent.replace(
                /[^0-9]/g,
                ""
            );

        if (onlyNumbers !== "") {
            houseCost =
                Number(onlyNumbers);
        }
    }

    const houseData = {

        plotSize:
            document.getElementById(
                "plotSize"
            )?.value || "",

        bhk:
            document.getElementById(
                "bhk"
            )?.value || "",

        floors:
            document.getElementById(
                "floors"
            )?.value || "",

        bedrooms:
            document.getElementById(
                "bedrooms"
            )?.value || "",

        bathrooms:
            document.getElementById(
                "bathrooms"
            )?.value || "",

        kitchen:
            document.getElementById(
                "kitchen"
            )?.value || "",

        houseCost:
            houseCost
    };

    localStorage.setItem(
        "plot2planHouseData",
        JSON.stringify(houseData)
    );

    window.location.assign("/exterior");

});
```

});
