fetch('/json/projetos.json')
    .then(response => response.json())
    .then(data => {
        const projetos = data.projetos.filter(projeto => projeto.id > 0).sort((a, b) => a.id - b.id);
        const itemsPerSlide = 6;
        const totalSlides = Math.ceil(projetos.length / itemsPerSlide);
        const carouselItemsContainer = document.getElementById('carouselItems');

        for (let i = 0; i < totalSlides; i++) {
            const carouselItem = document.createElement('div');
            carouselItem.className = `carousel-item ${i === 0 ? 'active' : ''}`;

            const rowDiv = document.createElement('div');
            rowDiv.className = 'row mx-5 slides_';
            rowDiv.innerHTML = '<h3>Pesquisas e Projetos</h3>'; // Adiciona o título

            for (let j = 0; j < itemsPerSlide; j++) {
                const index = i * itemsPerSlide + j;
                let projeto = projetos[index] || { id: 0, nome: "", imagem: "/assets/slides_home/noimg.png", pagina: "/pages/default.html" };

                const colDiv = document.createElement('div');
                colDiv.className = 'col-6 col-md-4 col-lg-2 p-2 slide-card';

                colDiv.innerHTML = `
                    <a href="#" class="slides-text" data-bs-toggle="modal" data-bs-target="#projectModal" data-projeto="${projeto.nome}" data-pagina="${projeto.pagina}">
                        <img src="${projeto.imagem}" class="d-block w-100 rounded-bottom" alt="${projeto.nome}">
                        <p class="text-primary fw-bold text-center m-2">${projeto.nome}</p>
                    </a>
                `;

                // Adiciona o evento de clique para abrir o modal
                colDiv.querySelector('.slides-text').addEventListener('click', function () {
                    const modalTitle = document.getElementById('projectModalLabel');
                    const modalIframe = document.getElementById('modalIframe');
                    modalTitle.textContent = `Detalhes do projeto: ${projeto.nome}`;
                    modalIframe.src = projeto.pagina;
                });

                rowDiv.appendChild(colDiv);
            }

            carouselItem.appendChild(rowDiv);
            carouselItemsContainer.appendChild(carouselItem);
        }
    })
    .catch(error => console.error('Erro ao carregar os dados:', error));

// menu
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    const isOpen = sidebar.classList.toggle("active");
    if (overlay) {
        overlay.classList.toggle("active", isOpen);
        overlay.setAttribute("aria-hidden", !isOpen);
    }
    document.body.classList.toggle("sidebar-open", isOpen);
}

function closeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    sidebar.classList.remove("active");
    if (overlay) {
        overlay.classList.remove("active");
        overlay.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("sidebar-open");
}

// Fechar menu ao clicar em um link (navegação ou âncora)
document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
        sidebar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                closeSidebar();
            });
        });
    }
    var overlay = document.getElementById("sidebar-overlay");
    if (overlay) {
        overlay.addEventListener("click", closeSidebar);
    }
});

//reveal

window.revelar = ScrollReveal({reset:true});
revelar.reveal('.efeito-txt-topo', {
    duration: 2000,
    distance: '90px'
});

revelar.reveal('.efeito-txt-card2', {
    duration: 2000,
    distance: '90px',
    delay: 300
});

revelar.reveal('.efeito-txt-card3', {
    duration: 2000,
    distance: '90px',
    delay: 500
});