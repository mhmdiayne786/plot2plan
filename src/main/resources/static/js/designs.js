const designs = [

{
name:"Modern Villa",
category:"Modern",
bhk:4,
budget:75,
image:"https://images.unsplash.com/photo-1600585154526-990dced4db0d",
rating:4.9,
area:"2400 sq.ft",
garage:"2 Cars",
floor:"G+1",
ai:"98%"
},

{
name:"Luxury Villa",
category:"Luxury",
bhk:5,
budget:120,
image:"https://images.unsplash.com/photo-1613977257363-707ba9348227",
rating:5.0,
area:"4200 sq.ft",
garage:"3 Cars",
floor:"G+2",
ai:"99%"
},

{
name:"Duplex House",
category:"Duplex",
bhk:4,
budget:60,
image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
rating:4.8,
area:"2600 sq.ft",
garage:"2 Cars",
floor:"G+1",
ai:"95%"
},

{
name:"Farm House",
category:"Farmhouse",
bhk:3,
budget:55,
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
rating:4.7,
area:"2800 sq.ft",
garage:"2 Cars",
floor:"Ground",
ai:"93%"
},

{
name:"Minimalist Home",
category:"Minimalist",
bhk:3,
budget:40,
image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
rating:4.6,
area:"1800 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"91%"
},

{
name:"Traditional House",
category:"Traditional",
bhk:3,
budget:35,
image:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
rating:4.5,
area:"1700 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"89%"
},

{
name:"Scandinavian Villa",
category:"Scandinavian",
bhk:4,
budget:68,
image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
rating:4.8,
area:"2500 sq.ft",
garage:"2 Cars",
floor:"G+1",
ai:"96%"
},

{
name:"Smart Home",
category:"Smart Home",
bhk:5,
budget:95,
image:"https://images.unsplash.com/photo-1605146769289-440113cc3d00",
rating:5,
area:"3500 sq.ft",
garage:"2 Cars",
floor:"G+2",
ai:"100%"
}

,

{
name:"Contemporary Villa",
category:"Modern",
bhk:4,
budget:70,
image:"https://images.unsplash.com/photo-1600607687644-c7171b42498f",
rating:4.8,
area:"2450 sq.ft",
garage:"2 Cars",
floor:"G+1",
ai:"97%"
},

{
name:"Beach House",
category:"Luxury",
bhk:5,
budget:150,
image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
rating:5.0,
area:"4500 sq.ft",
garage:"3 Cars",
floor:"G+2",
ai:"99%"
},

{
name:"Wooden Cabin",
category:"Traditional",
bhk:2,
budget:25,
image:"https://images.unsplash.com/photo-1448630360428-65456885c650",
rating:4.5,
area:"1200 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"88%"
},

{
name:"Glass House",
category:"Modern",
bhk:4,
budget:90,
image:"https://images.unsplash.com/photo-1600210492493-0946911123ea",
rating:4.9,
area:"3200 sq.ft",
garage:"2 Cars",
floor:"G+1",
ai:"98%"
},

{
name:"Eco House",
category:"Smart Home",
bhk:3,
budget:45,
image:"https://images.unsplash.com/photo-1568605114967-8130f3a36994",
rating:4.7,
area:"2000 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"95%"
},

{
name:"Urban Duplex",
category:"Duplex",
bhk:4,
budget:65,
image:"https://images.unsplash.com/photo-1570129477492-45c003edd2be",
rating:4.8,
area:"2700 sq.ft",
garage:"2 Cars",
floor:"G+1",
ai:"96%"
},

{
name:"Luxury Mansion",
category:"Luxury",
bhk:5,
budget:180,
image:"https://images.unsplash.com/photo-1600607688969-a5bfcd646154",
rating:5.0,
area:"6000 sq.ft",
garage:"4 Cars",
floor:"G+2",
ai:"100%"
},

{
name:"Town House",
category:"Modern",
bhk:3,
budget:42,
image:"https://images.unsplash.com/photo-1600573472592-401b489a3cdc",
rating:4.6,
area:"1850 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"92%"
},

{
name:"Hill View Home",
category:"Traditional",
bhk:4,
budget:58,
image:"https://images.unsplash.com/photo-1600047509358-9dc75507daeb",
rating:4.7,
area:"2400 sq.ft",
garage:"2 Cars",
floor:"G+1",
ai:"94%"
},

{
name:"Premium Farm Villa",
category:"Farmhouse",
bhk:4,
budget:62,
image:"https://images.unsplash.com/photo-1518780664697-55e3ad937233",
rating:4.8,
area:"3000 sq.ft",
garage:"2 Cars",
floor:"Ground",
ai:"97%"
},

{
name:"Compact Family Home",
category:"Minimalist",
bhk:2,
budget:22,
image:"https://images.unsplash.com/photo-1576941089067-2de3c901e126",
rating:4.4,
area:"1100 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"86%"
},

{
name:"Luxury Penthouse",
category:"Luxury",
bhk:5,
budget:160,
image:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
rating:5.0,
area:"5000 sq.ft",
garage:"3 Cars",
floor:"G+3",
ai:"100%"
},

{
name:"Classic Bungalow",
category:"Traditional",
bhk:3,
budget:38,
image:"https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
rating:4.5,
area:"1900 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"90%"
},

{
name:"Future Smart Villa",
category:"Smart Home",
bhk:4,
budget:82,
image:"https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4",
rating:4.9,
area:"3300 sq.ft",
garage:"2 Cars",
floor:"G+2",
ai:"99%"
},

{
name:"Scenic Cottage",
category:"Farmhouse",
bhk:2,
budget:28,
image:"https://images.unsplash.com/photo-1519643381401-22c77e60520e",
rating:4.6,
area:"1300 sq.ft",
garage:"1 Car",
floor:"Ground",
ai:"89%"
},

{
name:"Elite Duplex",
category:"Duplex",
bhk:5,
budget:78,
image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
rating:4.9,
area:"3400 sq.ft",
garage:"2 Cars",
floor:"G+2",
ai:"98%"
}

const container = document.getElementById("designContainer");

function displayDesigns(list){

    container.innerHTML="";

    list.forEach(design=>{

        container.innerHTML += `

        <div class="card">

            <img src="${design.image}" alt="${design.name}">

            <div class="cardContent">

                <span class="badge">${design.category}</span>

                <h3>${design.name}</h3>

                <div class="rating">

                    ⭐ ${design.rating} / 5

                </div>

                <div class="info">

                    <p><strong>Area</strong><br>${design.area}</p>

                    <p><strong>BHK</strong><br>${design.bhk} BHK</p>

                    <p><strong>Garage</strong><br>${design.garage}</p>

                    <p><strong>Floor</strong><br>${design.floor}</p>

                </div>

                <div class="price">

                    ₹ ${design.budget} Lakhs

                </div>

                <div class="aiMatch">

                    🤖 AI Match : ${design.ai}

                </div>

                <div class="buttons">

                    <button class="viewBtn"
                    onclick="viewDesign('${design.name}')">

                    View

                    </button>

                    <button class="saveBtn"
                    onclick="saveDesign('${design.name}')">

                    Save

                    </button>

                    <button class="planBtn"
                    onclick="planDesign('${design.name}')">

                    Floor Plan

                    </button>

                    <button class="contactBtn"
                    onclick="contactDesigner('${design.name}')">

                    Contact

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

displayDesigns(designs);

// =========================
// SEARCH
// =========================

function searchDesigns(){

    let keyword = document
    .getElementById("searchBox")
    .value
    .toLowerCase();

    let result = designs.filter(design =>

        design.name.toLowerCase().includes(keyword) ||

        design.category.toLowerCase().includes(keyword)

    );

    displayDesigns(result);

}


// =========================
// FILTERS
// =========================

function applyFilters(){

    let category =
    document.getElementById("categoryFilter").value;

    let bhk =
    document.getElementById("bhkFilter").value;

    let budget =
    document.getElementById("budgetFilter").value;

    let filtered = designs.filter(design=>{

        let categoryMatch =
        category==="All" ||
        design.category===category;

        let bhkMatch =
        bhk==="All" ||
        design.bhk==bhk;

        let budgetMatch=true;

        if(budget==="20")
            budgetMatch=design.budget<=20;

        else if(budget==="40")
            budgetMatch=design.budget>20 && design.budget<=40;

        else if(budget==="60")
            budgetMatch=design.budget>40 && design.budget<=60;

        else if(budget==="100")
            budgetMatch=design.budget>60;

        return categoryMatch &&
               bhkMatch &&
               budgetMatch;

    });

    displayDesigns(filtered);

}


// =========================
// BUTTON FUNCTIONS
// =========================

function viewDesign(name){

    alert("Opening 3D View for " + name);

}

function saveDesign(name){

    alert(name + " added to favourites ❤️");

}

function planDesign(name){

    alert("Showing Floor Plan of " + name);

}

function contactDesigner(name){

    alert("Connecting you with the designer of " + name);

}


// =========================
// LIVE SEARCH
// =========================

document
.getElementById("searchBox")
.addEventListener("keyup",searchDesigns);


// =========================
// INITIAL LOAD
// =========================

displayDesigns(designs);

];



