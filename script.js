document.getElementById("btnReadMore").addEventListener("click", () => {
  alert("Scrolling to more details...");
});

document.getElementById("btnJoinTop").addEventListener("click", () => {
  alert("Opening join page...");
});

document.getElementById("searchInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    alert("Searching for: " + this.value);
  }
});
