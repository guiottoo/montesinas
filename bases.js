var Navbar = document.getElementById("nav")
var Footer = document.getElementById("footer")

if (Navbar) {
    Navbar.innerHTML = `
    <nav class="navbar navbar-expand-lg">
        <div class="container-fluid mx-5">
            <a class="navbar-brand " href="../index.html">
                <img src="../assets/logo.png" alt="logo instituto monte sinai">
            </a>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse justify-content-end" id="navbarNavDropdown">
            <ul class="navbar-nav">

                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    RPPN / Instituto
                    </a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="documentos.html" target="_blank">Documentos</a></li>
                        <li><a class="dropdown-item" href="instituto.html" target="_blank">Instituto</a></li>
                    </ul>
                </li>

                <li class="nav-item">
                    <a class="nav-link " href="noticias.html" target="_blank">Notícias</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link " href="pesquisas-e-projetos.html" target="_blank">Pesquisas e Projetos</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link " href="conceitos-e-legislação.html" target="_blank">Conceitos e Legislação</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link " href="transparência.html" target="_blank">Transparência</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link t" href="agenda.html" target="_blank">Agenda</a>
                </li>

            </ul>
        </div>
    </div>
    </nav>
    `
}

if (Footer) {
    Footer.innerHTML = `
    <footer class="footer d-flex">
        <div class="container mx-5">
            <div class="row">
                <div class="col-md-4">
                    <h5>Instituto Monte Sinai</h5>
                    <ul>
                        <li>Rodovia do Café - BR 376 - Km 302</li>
                        <li>Serra do Cadeado - Mauá da Serra - PR</li>
                        <li>CEP 86.828-000</li>
                        <li>Coordenadas: UTM 22K 484673.47mE 7352852.64mS</li>
                    </ul>
                </div>
                
                <div class="col-md-4">
                    <h5>Contato</h5>
                    <p><b>Telefone:</b> (41) 1234-5678</p>
                    <p><a href="mailto:contato@institutomontesinai.org.br"><b>Email:</b> contato@institutomontesinai.org.br</a></p>
                </div>

                <div class="col-md-4">
                    <h5>Redes Sociais</h5>
                    <div class="social-icons">
                        <a href="https://www.facebook.com/rppnmontesinai" target="_blank" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>
                        <a href="https://www.instagram.com/rppnmontesinai/?hl=pt-br" target="_blank" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                        <a href="https://api.whatsapp.com/send?phone=554388182120" target="_blank" aria-label="Whatsapp"><i class="fa-brands fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
            <p class="text-center">2024 por Instituto Monte Sinai. Desenvolvido por <a href="https://www.instagram.com/agenciastroweb/?next=%2F" target="_blank">Agência Astro</a></p>
        </div>
    </footer>`
}