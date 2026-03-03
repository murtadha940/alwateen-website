function toggleMenu(){
    let nav = document.getElementById("nav");
    nav.style.display = nav.style.display === "block" ? "none" : "block";
}

function openModal(){
    document.getElementById("modal").style.display="block";
}

function closeModal(){
    document.getElementById("modal").style.display="none";
}