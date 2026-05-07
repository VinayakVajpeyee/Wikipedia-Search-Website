const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-input");
const resultContainer = document.querySelector(".result-container");
const loader = document.querySelector(".loader");

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value;

    if (searchTerm.trim() === ""){
        alert("Please Enter any search term");
        return;
    }

    console.log("search term: ", searchTerm);
    fetchResults(searchTerm);
});

async function fetchResults(searchTerm){
    loader.style.display = "block";
    resultContainer.innerHTML = "";

    const endpoint = `https://en.wikipedia.org/w/api.php?action=query&list=search&utf8=&format=json&origin=*&srlimit=10&srsearch=${searchTerm}`;

    try{
        const response = await fetch(endpoint);
        if(!response.ok){
            throw new Error("Network issue");
        }

        const json = await response.json();
        console.log("json data: ", json);
        displayResults(json.query.search);

    }catch (error){
        console.log("Fetch error: ", error);
        resultContainer.innerHTML = `<div class='result-item'>Error fetching results. Please try again.</div>`;
    }finally{
        loader.style.display = "none";
    }
}

function displayResults(results){
    if(results.length === 0){
        resultContainer.innerHTML = `<div class="result-item">No results found.</div>`;
        return;
    }

    results.forEach((result) => {
        const resultURL = `https://en.wikipedia.org/?curid=${result.pageid}`;
        const resultItem = document.createElement("div");
        resultItem.classList.add("result-item");

        resultItem.innerHTML = `
            <a href="${resultURL}" target="_blank" rel="noopener">
                <h3 class="result-title">${result.title}</h3>
            </a>
            <div class="result-snippet">${result.snippet}...</div>
        `;

        resultContainer.appendChild(resultItem);
    });
}