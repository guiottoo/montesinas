var Navbar = document.getElementById("nav")
var Footer = document.getElementById("footer")

if (Navbar) {
    Navbar.innerHTML = `
        <nav class="navbar navbar-expand-lg">
            <div class="container-fluid mx-5">
                <a class="navbar-brand" href="../index.html">
                    <img class="logo" src="../assets/logo.png" alt="logo instituto monte sinai">
                </a>

                <button class="btn" type="button" onclick="toggleSidebar()">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div id="sidebar" class="sidebar bg-light">
                    <button class="btn-close m-3" onclick="toggleSidebar()"></button>
                    <ul class="list-unstyled p-4 sidebar-content">
                        <li><img src="../assets/logo.png" alt="logo-institutomontesinai" width="60px"></li>
                        <li><h4><strong>RPPN / Instituto</strong></h4></li>
                        <li><a href="pesquisas-e-projetos.html#projetos">Projetos</a></li>
                        <li><a href="pesquisas-e-projetos.html#pesquisas">Pesquisa científica</a></li>
                        <li><a href="documentos.html">Documentos</a></li>
                        <li><a href="conceitos-e-legislação.html">Conceitos e Legislação</a></li>
                        <li><a href="transparência.html">Transparência</a></li>
                        <li><a href="agenda.html">Agenda</a></li>
                        <li><a href="contato.html">Contato</a></li>
                    </ul>

                    <div class="social-sidebar">
                        <h6>NOS ACOMPANHE NAS REDES SOCIAIS</h6>
                        <br>
                        <div class="social-icons d-flex gap-3 ">
                            <a href="https://www.facebook.com/rppnmontesinai" target="_blank" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>
                            <a href="https://www.instagram.com/rppnmontesinai/?hl=pt-br" target="_blank" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                        </div>
                    </div>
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
                        <li>Descrição de acesso: BR 376, KM 301 + 300 metros, sentido Mauá da Serra para Ortigueira</li>
                        <li>Serra do Cadeado - Mauá da Serra - PR</li>
                        <li>CEP 86.828-000</li>
                        <li>Coordenadas: UTM 22K 484673.47mE 7352852.64mS</li>
                    </ul>
                </div>
                
                <div class="col-md-4">
                    <h5>Contato</h5>
                    <p><b>Telefone:</b> (44) 99960-8700</p>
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
            <p class="text-center">2024 por Instituto Monte Sinai. Desenvolvido por <a href="https://agenciastro.com.br" target="_blank">Agência Astro</a></p>
        </div>
    </footer>`
}