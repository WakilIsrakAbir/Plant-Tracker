let thrivingList = [];
let strugglingList = [];
let currentStatus = "all"

let total = document.getElementById("total");
let thriveCount = document.getElementById("thriveCount");
let strugglingCount = document.getElementById("strugglingCount");

// console.log(total);
// console.log(strugglingCount);
// console.log(thriveCount);


const allFilterBtn = document.getElementById("all-filter-btn");
const thrivingFilterBtn = document.getElementById("thriving-filter-btn");
const strugglingFilterBtn = document.getElementById("struggling-filter-btn");


const allCardSection = document.getElementById("allCards");
// console.log(allCardSection.children.length);

const mainContainer = document.querySelector("main");
// console.log(mainContainer);


// const allFilterBtn = document.getElementById("all-filter-btn");
// allFilterBtn.addEventListener("click", function() {
//     alert("click from add event listner")
// });


const filterSection = document.getElementById("filtered-section");






function calculateCount() {
    total.innerText = allCardSection.children.length;
    thriveCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
}
calculateCount();




function toggleStyle(id) {
    // adding green bg for all
    allFilterBtn.classList.add("bg-green-600", "text-black");
    thrivingFilterBtn.classList.add("bg-green-600", "text-black");
    strugglingFilterBtn.classList.add("bg-green-600", "text-black");


    // if any button has black then remove
    allFilterBtn.classList.remove("bg-black", "text-white");
    thrivingFilterBtn.classList.remove("bg-black", "text-white");
    strugglingFilterBtn.classList.remove("bg-black", "text-white");

    // console.log(id);
    const selected = document.getElementById(id);
    // console.log(selected);

    currentStatus = id;

    // adding black bg for current button
    selected.classList.remove("bg-green-600", "text-black");
    selected.classList.add("bg-black", "text-white");


    if(id == "thriving-filter-btn"){
        allCardSection.classList.add("hidden");
        filterSection.classList.remove("hidden");
        renderThriving();
    }
    else if(id == "all-filter-btn"){
        allCardSection.classList.remove("hidden");
        filterSection.classList.add("hidden");
    }
    else if(id == "struggling-filter-btn"){
        allCardSection.classList.add("hidden");
        filterSection.classList.remove("hidden");
        renderStruggling();
    }
}




mainContainer.addEventListener("click", function(event) {
    console.log("event.target.classList.contains");

    if(event.target.classList.contains("thriveing-btn")){

        const parentNode = event.target.parentNode.parentNode;

        const plantName = parentNode.querySelector(".plantName").innerText;
        const latinName = parentNode.querySelector(".latinName").innerText;
        const light = parentNode.querySelector(".light").innerText;
        const water = parentNode.querySelector(".water").innerText;
        const status = parentNode.querySelector(".status").innerText;
        const notes = parentNode.querySelector(".notes").innerText;
        // console.log(plantName);
        // console.log(latinName);
        // console.log(light);
        // console.log(water);
        // console.log(status);
        // console.log(notes);
        parentNode.querySelector(".status").innerText = "Thrive";

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            status: "Thrive",
            notes
        }
        // console.log(cardInfo);



        const plantExist = thrivingList.find(item => item.plantName == cardInfo.plantName);

        if(!plantExist) {
            thrivingList.push(cardInfo)
        }
        // console.log(thrivingList);

        strugglingList = strugglingList.filter(item => item.plantName != cardInfo.plantName);

        calculateCount();

        if(currentStatus == "struggling-filter-btn"){
            renderStruggling();
        }
    }
    else if(event.target.classList.contains("struggling-btn")){

        const parentNode = event.target.parentNode.parentNode;

        const plantName = parentNode.querySelector(".plantName").innerText;
        const latinName = parentNode.querySelector(".latinName").innerText;
        const light = parentNode.querySelector(".light").innerText;
        const water = parentNode.querySelector(".water").innerText;
        const status = parentNode.querySelector(".status").innerText;
        const notes = parentNode.querySelector(".notes").innerText;
        // console.log(plantName);
        // console.log(latinName);
        // console.log(light);
        // console.log(water);
        // console.log(status);
        // console.log(notes);
        parentNode.querySelector(".status").innerText = "Struggle";

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            status: "Struggle",
            notes
        }
        // console.log(cardInfo);



        const plantExist = strugglingList.find(item => item.plantName == cardInfo.plantName);

        if(!plantExist) {
            strugglingList.push(cardInfo);
        }
        // console.log(thrivingList);
        thrivingList = thrivingList.filter(item => item.plantName != cardInfo.plantName);

        if(currentStatus == "thriving-filter-btn"){
            renderThriving();
        }

        calculateCount();

        // renderStruggling();
    }
});





function renderThriving() {
    filterSection.innerHTML = "";
    for(let thrive of thrivingList){
        // console.log(thrive);
        let div = document.createElement("div");
        div.className = "card bg-slate-100 flex justify-between border p-5 rounded-lg"
        div.innerHTML = `
        <div class=" space-y-6">
                    <!-- part-1 -->
                    <div class="">
                        <p class="plantName text-4xl">${thrive.plantName}</p>
                        <p class="latinName">Latin Name</p>
                    </div>
                    <!-- part-2 -->
                     <div class="flex gap-5">
                        <p class="light bg-gray-100 p-1 rounded-sm px-3">Bright Indicate</p>
                        <p class="water bg-gray-100 p-1 rounded-sm px-3">Weekly</p>
                     </div>
                     <!-- part-3 --> 
                      <p class="status">${thrive.status}</p>
                      <p class="notes">New Leaf Unfurling by the East Window</p>
                    <!-- part-4 -->
                     <div class="flex gap-10">
                        <button class="thriveing-btn bg-purple-600 px-5 py-2 text-white rounded-md cursor-pointer">Thrive</button>
                        <button class="struggling-btn bg-red-600 px-5 py-2 text-white rounded-md cursor-pointer">Struggle</button>
                     </div>
                </div>
                <!-- right part -->
                <div class="">
                    <button class="btn-delete bg-red-600 px-5 py-2 text-white rounded-md cursor-pointer">Delete</button>
                </div>
        `
        filterSection.appendChild(div);
    }
} 






function renderStruggling() {
    filterSection.innerHTML = "";
    for(let struggle of strugglingList){
        // console.log(thrive);
        let div = document.createElement("div");
        div.className = "card bg-slate-100 flex justify-between border p-5 rounded-lg"
        div.innerHTML = `
        <div class=" space-y-6">
                    <!-- part-1 -->
                    <div class="">
                        <p class="plantName text-4xl">${struggle.plantName}</p>
                        <p class="latinName">Latin Name</p>
                    </div>
                    <!-- part-2 -->
                     <div class="flex gap-5">
                        <p class="light bg-gray-100 p-1 rounded-sm px-3">Bright Indicate</p>
                        <p class="water bg-gray-100 p-1 rounded-sm px-3">Weekly</p>
                     </div>
                     <!-- part-3 --> 
                      <p class="status">${struggle.status}</p>
                      <p class="notes">New Leaf Unfurling by the East Window</p>
                    <!-- part-4 -->
                     <div class="flex gap-10">
                        <button class="thriveing-btn bg-purple-600 px-5 py-2 text-white rounded-md cursor-pointer">Thrive</button>
                        <button class="struggling-btn bg-red-600 px-5 py-2 text-white rounded-md cursor-pointer">Struggle</button>
                     </div>
                </div>
                <!-- right part -->
                <div class="">
                    <button class="btn-delete bg-red-600 px-5 py-2 text-white rounded-md cursor-pointer">Delete</button>
                </div>
        `
        filterSection.appendChild(div);
    }
} 