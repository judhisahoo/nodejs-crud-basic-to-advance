

const API_URL = "/api/v1/items";
const itemForm = document.getElementById("itemForm");
const itemInput = document.getElementById("itemInput");
const itemList = document.getElementById("itemList");

// fetch item list
async function fetchItem() {
  const res = await fetch(API_URL);
  const items = await res.json();
  renderItem(items);
}

/// render item
function renderItem(items) {
  itemList.innerHTML="";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-gray-50 p-2 rounded shadow";
    li.innerHTML = `
    <span class="flex-1 outline-none" contenteditable="true" data-id="${item.id}">${item.name}</span>

    <div class="space-x-2">
        <button class="update-btn px-3 py-1 bg-green-500 text-white rounded">Update</button>
        <button class="delete-btn px-3 py-1 bg-red-500 text-white rounded">Delete</button>
      </div>
    `;


    // update item
    li.querySelector(".update-btn").addEventListener("click", async ()=>{
      const newValue = li.querySelector("span").innerText.trim();

      if(!newValue) return;

      await fetch(`${API_URL}/${item.id}`,{
        method:"PUT",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify({name:newValue})
      });

      fetchItem();
    })

    //delete item
    li.querySelector(".delete-btn").addEventListener("click",async ()=>{
      await fetch(`${API_URL}/${item.id}`,{method:"DELETE"});
      fetchItem();
    });

    itemList.appendChild(li);
  });
}

//add new item
  itemForm.addEventListener("submit", async e => {
    e.preventDefault();

    const name = itemInput.value.trim();
    if(!name) return;

    await fetch(API_URL,{
      method:"POST",
      headers:{
        "Content-Type": "application/json" 
      },
      body:JSON.stringify({name})
    });

    itemInput.value="";
    fetchItem();
  });

  //inital load
  fetchItem();
