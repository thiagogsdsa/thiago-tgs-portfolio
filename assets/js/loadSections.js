// assets/js/loadSections.js

document.addEventListener('DOMContentLoaded', async () => {
  const sections = [
    'sections/banner.html',
    'sections/about.html',
    'sections/education.html',
    'sections/skills.html',
    'sections/softskills.html',
   // 'sections/certifications.html',
    'sections/projects_ds.html',
    'sections/projects_tech.html',
    'sections/apps.html',
    'sections/studies.html',
    'sections/posts.html',
    'sections/contact.html',
    'sections/footer.html'
  ];

  const container = document.getElementById('content-wrapper');

  for (const path of sections) {
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const html = await response.text();
      container.insertAdjacentHTML('beforeend', html);
    } catch (err) {
      console.error(`Error loading ${path}:`, err);
    }
  }
});
