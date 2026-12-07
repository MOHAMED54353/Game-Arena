const sections = [
  //   ["header", "components/navbar.html"],
  ["hero-content", "sections/hero.html"],
  ["our-games", "sections/our-games.html"],
  ["what-we-do", "sections/what-we-do.html"],
  ["our-team", "sections/our-team.html"],
  //   ["faq", "sections/faq.html"],
  //   ["contact", "sections/contact.html"],
  //   ["footer", "components/footer.html"],
];

async function loadSections() {
  for (const [id, file] of sections) {
    const response = await fetch(file);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
  }
}

loadSections();
