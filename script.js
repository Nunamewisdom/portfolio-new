

// Get elements
  const contactBtn = document.querySelector('.connect');
  const modal = document.getElementById('contact-modal');
  const closeBtn = document.querySelector('.close-btn');

  // Open modal when "Let's connect" is clicked
  contactBtn.addEventListener('click', (e) => {
    e.preventDefault(); // prevent jump
    modal.style.display = 'flex';
  });

  // Close modal when the close (×) button is clicked
  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Close modal when user clicks outside of the box
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });






  const viewProjectsBtn = document.getElementById("viewProjects");
const loadingModal = document.getElementById("loadingModal");

viewProjectsBtn.addEventListener("click", (e) => {
  e.preventDefault();
  
  // Show loading popup
  loadingModal.style.display = "flex";

  // Hide after 2 seconds and redirect to your projects
  setTimeout(() => {
    loadingModal.style.display = "none";
    // You can open a new page or show another popup here
    window.location.href = "#projects"; // or replace with your project section/page
  }, 2000);
});

