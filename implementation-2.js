const projectNames = [
    'Damori Branding',
    'Rebranding',
    'Damori Branding',
    'Damori Branding',
];

const projectGrid = document.querySelector('#project-grid');
const projectCard = document.querySelector('#project-card');

for (const name of projectNames) {
    const card = projectCard.content.cloneNode(true);
    card.querySelector('h3').textContent = name;
    projectGrid.append(card);
}
