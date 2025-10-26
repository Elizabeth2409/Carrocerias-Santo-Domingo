const projectData = [
    {
        name: "REPARACION DE LATERALES",
        category: "reparaciones todos",
        image: "../img/reparacion_laterales.png"
    },
    {
        name: "NUEVA PINTURA",
        category: "pinturas todos",
        image: "../img/pintura_nueva1.png"
    },
    {
        name: "FABRICACION",
        category: "fabricaciones todos",
        image: "../img/fabricacion1.png"
    },
    {
        name: "REPARACION DE PISO",
        category: "reparaciones todos",
        image: "../img/repacion_piso.png"
    },
    {
        name: "NUEVA PINTURA",
        category: "pinturas todos",
        image: "../img/pintura_nueva2.png"
    },
    {
        name: "FABRICACION",
        category: "fabricaciones todos",
        image: "../img/fabricacion2.png"
    },
    {
        name: "REPARACION DE DURMIENTE",
        category: "reparaciones todos",
        image: "../img/repacion_durmiente.png"
    }
];


document.addEventListener('DOMContentLoaded', function () {
    const gridContainer = document.getElementById('portfolio-grid-container');
    const filterButtons = document.querySelectorAll('.filter-btn');

    function renderProjects(projects) {
        let html = '';
        projects.forEach(project => {
            html += `
                <div class="project-card" data-category="${project.category}">
                    <div class="project-image-placeholder">
                        <img src="${project.image}" alt="${project.name}" loading="lazy">
                    </div>
                    <div class="project-info-port">${project.name}</div>
                </div>
            `;
        });
        gridContainer.innerHTML = html;
    }

    function applyFilter(filterValue) {
        
        gridContainer.classList.add('is-exiting');

        setTimeout(() => {
            
            const filteredData = projectData.filter(project => {
                return filterValue === 'todos' || project.category.includes(filterValue);
            });

            renderProjects(filteredData);
            
            requestAnimationFrame(() => {
                gridContainer.classList.remove('is-exiting');
            });
            
        }, 300);
    }
    
    renderProjects(projectData);

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            applyFilter(filterValue); 
        });
    });
    
});