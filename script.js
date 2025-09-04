// Global JavaScript for Writer Demo site
// Handles navigation highlighting and toggling collapsible sections

// Highlight the current navigation link based on the URL
function highlightNav() {
  const navLinks = document.querySelectorAll('nav a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    // Compare only the file name portion so that links work from nested directories
    const linkPath = href.split('/').pop();
    if (linkPath === currentPath) {
      link.classList.add('active');
    }
  });
}

// Attach click listeners to collapsible headers
function enableToggles() {
  const headers = document.querySelectorAll('.toggle-header');
  headers.forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const isOpen = content.style.display === 'block';
      content.style.display = isOpen ? 'none' : 'block';
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  highlightNav();
  enableToggles();
});
