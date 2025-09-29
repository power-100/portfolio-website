function displayMenue() {
  const menue = document.getElementById('menue');
  
    if (menue.style.display === "block") {
    menue.style.display = "none"; // hide it
  } else {
    menue.style.display = "block"; // show it
  }
}

    //discription modal popup for projects
    function openModal(title, description, link, video) {
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalDescription").textContent = description;
      document.getElementById("modalLink").href = link;
      document.getElementById("modalVideo").src = video;
      document.getElementById("projectModal").style.display = "block";
    }

    function closeModal() {
      document.getElementById("projectModal").style.display = "none";
    }

    // close modal on outside click
    // not imp good to have 
    window.onclick = function(event) {
      const modal = document.getElementById("projectModal");
      if (event.target == modal) {
        closeModal();
      }
    }