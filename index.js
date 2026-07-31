function openNav() {
    document.getElementById("mobileNav").style.width = "70%";
    document.getElementById("openButton").classList.add("hidden");
}

function closeNav() {
    document.getElementById("mobileNav").style.width = "0";
    document.getElementById("openButton").classList.remove("hidden");
}