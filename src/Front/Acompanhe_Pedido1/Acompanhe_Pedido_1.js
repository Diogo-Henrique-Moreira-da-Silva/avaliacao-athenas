function search() {
    const query = document.getElementById("searchBar").value.toLowerCase();
    if (query === "davi") {
        document.getElementById("formEvent").style.display = "block";
        document.getElementById("formMenu").style.display = "block";
    } else {
        document.getElementById("formEvent").style.display = "none";
        document.getElementById("formMenu").style.display = "none";
        alert("Cliente não encontrado.");
    }
}

function showForm(formType) {
    if (formType === "event") {
        document.getElementById("formEvent").classList.remove("hidden");
        document.getElementById("formMenu").classList.add("hidden");
    } else if (formType === "menu") {
        document.getElementById("formMenu").classList.remove("hidden");
        document.getElementById("formEvent").classList.add("hidden");
    }
}