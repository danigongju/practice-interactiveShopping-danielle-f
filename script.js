
const newItem = document.getElementById("item");
const list = document.getElementById("add");
const ul = document.querySelector("ul");

list.addEventListener("click", function (event) {
    event.preventDefault();

    let newItemVal = newItem.value;

    const newList = document.createElement("li");
    newList.textContent = newItemVal;
    ul.appendChild(newList);

    const delButton = document.createElement("button");
    delButton.textContent = "Delete";
    newList.appendChild(delButton);

    delButton.addEventListener("click", function (event) {
        event.preventDefault();

        newList.remove();


    });

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    newList.appendChild(editButton);

    editButton.addEventListener("click", function (event) {
        event.preventDefault();

        if (editButton.textContent === "Save") return;

        const editItem = document.createElement("input");
        editItem.type = "text";
        editItem.value = newItemVal;
        newList.firstChild.replaceWith(editItem);

        editButton.textContent = "Save";

        editButton.addEventListener("click", function saveHandler(event) {
            event.preventDefault();

            newItemVal = editItem.value;

            const updatedItem = document.createTextNode(editItem.value);
            editItem.replaceWith(updatedItem);

            editButton.textContent = "Edit";


            editButton.removeEventListener("click", saveHandler);


        });
    });

    newItem.value = "";
});

