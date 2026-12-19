document.addEventListener("DOMContentLoaded", () => {
    const temaSalvo = localStorage.getItem("obalonista_tema");
    const botaoTema = document.createElement("button");
    const iconeTema = document.createElement("i");
    const botaoTopo = document.createElement("button");
    const iconeTopo = document.createElement("i");
    const controles = document.createElement("div");

    controles.className = "site-controls";
    controles.setAttribute("aria-label", "Controles da página");

    botaoTema.type = "button";
    botaoTema.className = "site-control-button theme-toggle";
    botaoTema.setAttribute("aria-pressed", temaSalvo === "dark" ? "true" : "false");
    iconeTema.className = temaSalvo === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    iconeTema.setAttribute("aria-hidden", "true");
    botaoTema.appendChild(iconeTema);

    botaoTopo.type = "button";
    botaoTopo.className = "site-control-button";
    botaoTopo.setAttribute("aria-label", "Voltar ao topo");
    botaoTopo.title = "Voltar ao topo";
    botaoTopo.hidden = true;
    iconeTopo.className = "bi bi-arrow-up";
    iconeTopo.setAttribute("aria-hidden", "true");
    botaoTopo.appendChild(iconeTopo);

    document.body.dataset.theme = temaSalvo === "dark" ? "dark" : "light";
    controles.appendChild(botaoTopo);
    document.body.appendChild(controles);

    const navbarContainer = document.querySelector(".top-navbar .container");
    if (navbarContainer) {
        navbarContainer.appendChild(botaoTema);
    } else {
        controles.appendChild(botaoTema);
    }

    function atualizarBotaoTema() {
        const temaEscuroAtivo = document.body.dataset.theme === "dark";
        botaoTema.setAttribute("aria-label", temaEscuroAtivo ? "Ativar modo claro" : "Ativar modo escuro");
        botaoTema.title = temaEscuroAtivo ? "Ativar modo claro" : "Ativar modo escuro";
        botaoTema.setAttribute("aria-pressed", temaEscuroAtivo ? "true" : "false");
        iconeTema.className = temaEscuroAtivo ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }

    atualizarBotaoTema();

    botaoTema.addEventListener("click", () => {
        const novoTema = document.body.dataset.theme === "dark" ? "light" : "dark";
        document.body.dataset.theme = novoTema;
        localStorage.setItem("obalonista_tema", novoTema);
        atualizarBotaoTema();
    });

    function atualizarVisibilidadeBotaoTopo() {
        botaoTopo.hidden = window.scrollY < 300;
    }

    window.addEventListener("scroll", atualizarVisibilidadeBotaoTopo, { passive: true });
    atualizarVisibilidadeBotaoTopo();

    botaoTopo.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    });

    // Página Principal (Formulário de Contato)
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nome = document.getElementById("name-field").value;
            const tel = document.getElementById("tel-field").value;
            const assunto = document.getElementById("subject-field").value;
            const mensagem = document.getElementById("message-field").value;

            const texto = `Olá, Gabriel!

Meu nome é ${nome}
Telefone: ${tel}
Data da Comemoração: ${assunto}
Mensagem:
${mensagem}`;

            const numero = "5518991924483";
            const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

            window.open(url, "_blank");
        });
    }

    // Página de Simulador
    
    const largura = document.getElementById('largura');
    const altura = document.getElementById('altura');
    const colunas = document.getElementById('colunas');
    const tipoBalao = document.getElementById('tipoBalao');
    const btCalcular = document.getElementById('btCalcular');
    const resultado = document.getElementById('resultado');
    const valorResultado = document.getElementById('valorResultado');
    const btWhatsapp = document.getElementById('btWhatsapp');
    const ultimaSimulacao = document.getElementById('ultimaSimulacao');
    const historicoResultado = document.getElementById('historicoResultado');
    const btApagar = document.getElementById('btApagar');

    if (btCalcular) {
        let valorEstimado = 0;
        let metrosBalao = 0;
        let descricaoColunas = '';
        let descricaoBalao = '';
        let larguraPainel = 0;
        let alturaPainel = 0;
        let simulacaoValida = false;

        btCalcular.addEventListener('click', () => {
            larguraPainel = parseFloat(largura.value);
            alturaPainel = parseFloat(altura.value);
            const quantidadeColunas = parseInt(colunas.value);
            const precoMetro = parseFloat(tipoBalao.value);

            resultado.style.display = 'none';
            simulacaoValida = false;

            if (!Number.isFinite(larguraPainel) || !Number.isFinite(alturaPainel) || larguraPainel <= 0 || alturaPainel <= 0) {
                alert('Informe medidas válidas para o painel!');
                return;
            }

            if (colunas.value === '') {
                alert('Selecione a disposição dos balões!');
                return;
            }

            if (quantidadeColunas === 0) {
                alert('Projetos personalizados precisam de avaliação individual. Entre em contato para solicitar seu orçamento!');
                return;
            }

            if (tipoBalao.value === '') {
                alert('Selecione o tipo de balão!');
                return;
            }

            descricaoColunas = (quantidadeColunas === 1) ? 'Uma coluna lateral' : 'Duas colunas laterais';
            descricaoBalao = (precoMetro === 140) ? 'Cores tradicionais' : 'Cores especiais ou metalizadas';

            // Correção dos operadores de multiplicação (*)
            metrosBalao = alturaPainel * quantidadeColunas;
            valorEstimado = metrosBalao * precoMetro;

            document.getElementById('medidasResultado').textContent = `Painel: ${larguraPainel}m de largura x ${alturaPainel}m de altura`;
            document.getElementById('colunasResultado').textContent = `Decoração: ${descricaoColunas}`;
            document.getElementById('tipoResultado').textContent = `Balões: ${descricaoBalao}`;
            document.getElementById('metrosResultado').textContent = `Quantidade estimada: ${metrosBalao} metros lineares`;
            
            valorResultado.textContent = valorEstimado.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });

            resultado.style.display = 'block';
            simulacaoValida = true;

            localStorage.setItem('largura', larguraPainel);
            localStorage.setItem('altura', alturaPainel);
            localStorage.setItem('colunas', quantidadeColunas);
            localStorage.setItem('tipoBalao', precoMetro);
            localStorage.setItem('valorEstimado', valorEstimado);
            localStorage.setItem('dataSimulacao', new Date().toLocaleDateString('pt-BR'));

            mostrarHistorico();
        });

        function mostrarHistorico() {
            const valorSalvo = localStorage.getItem('valorEstimado');
            const dataSalva = localStorage.getItem('dataSimulacao');

            if (valorSalvo !== null) {
                const valorFormatado = Number(valorSalvo).toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                });

                historicoResultado.textContent = `Última estimativa: ${valorFormatado} (${dataSalva || 'Data não informada'})`;
                ultimaSimulacao.style.display = 'block';
            } else {
                ultimaSimulacao.style.display = 'none';
            }
        }

        if (btApagar) {
            btApagar.addEventListener('click', () => {
                ['largura', 'altura', 'colunas', 'tipoBalao', 'valorEstimado', 'dataSimulacao']
                    .forEach((chave) => localStorage.removeItem(chave));
                ultimaSimulacao.style.display = 'none';
                alert('Histórico apagado com sucesso!');
            });
        }

        if (btWhatsapp) {
            btWhatsapp.addEventListener('click', () => {
                if (!simulacaoValida) return;

                const texto = `Olá, Gabriel!

Fiz uma simulação pelo site O Balonista e gostaria de solicitar um orçamento.

Medidas do painel: ${larguraPainel}m de largura x ${alturaPainel}m de altura.
Decoração: ${descricaoColunas}
Tipo de balão: ${descricaoBalao}
Quantidade estimada: ${metrosBalao} metros lineares.
Investimento estimado: ${valorEstimado.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}

Gostaria de receber um orçamento personalizado!`;

                const numero = '5518991924483';
                const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
                window.open(url, '_blank');
            });
        }

        mostrarHistorico();
    }
});

// =====================================================
    // GALERIA O BALONISTA

    const fotosGaleria = [

       {
            arquivo: "/imgs/fotos/orelhamickeyfazenda (1).jpeg",
            titulo: "Arco de Entrada - Fazendinha do Mickey",
            categoria: "infantil",
            descricao: "Surpreenda seus convidados desde a entrada."
        },
        
        {
            arquivo: "/imgs/fotos/mickeyfazenda.jpeg",
            titulo: "Fazendinha do Mickey",
            categoria: "infantil",
            descricao: "Paleta de cores que sai do óbvio e traz personalidade ao tema."
        },
        
        {
            arquivo: "/imgs/fotos/clinica.jpg",
            titulo: "Decoração Corporativa",
            categoria: "corporativo",
            descricao: "Balões também transformam ambientes profissionais."
        }, 
        
        {
            arquivo: "/imgs/fotos/floresta.jpeg",
            titulo: "Festa Bosque",
            categoria: "infantil",
            descricao: "Decoração linda com balões pendurados."
        },
        
       {
            arquivo: "/imgs/fotos/adulto.jpeg",
            titulo: "Festa para Adultos ",
            categoria: "especial",
            descricao: "Tons metalizados que trazem a elegância que seu evento precisa."
        },
        
        {
            arquivo: "/imgs/fotos/gato.png",
            titulo: "Festa Gatinhos ",
            categoria: "infantil",
            descricao: "Detalhes especiais para celebrar em um tema lindo."
        },

        {
            arquivo: "/imgs/fotos/IMG_5076.jpg",
            titulo: "Chá de Bebê Clean",
            categoria: "especial",
            descricao: "Cada detalhe faz parte da experiência."
        },

         {
            arquivo: "/imgs/fotos/adulto1.jpeg",
            titulo: "Festa para Adultos ",
            categoria: "especial",
            descricao: "A combinação perfeita de preto e dourado."
        },

        {
            arquivo: "/imgs/fotos/IMG_5078.jpg",
            titulo: "Chá de Bebê Clean",
            categoria: "especial",
            descricao: "Criatividade em cada composição."
        },

         {
            arquivo: "/imgs/fotos/aereomenina.jpeg",
            titulo: "Festa Bosque para meninas",
            categoria: "infantil",
            descricao: "A beleza que um arco aéreo pode agregar ao seu evento! ."
        },
        
        
        {
            arquivo: "/imgs/fotos/IMG_6432.jpg",
            titulo: "Festa Futebol",
            categoria: "infantil",
            descricao: "Cores vibrantes para uma festa inesquecível."
        },

        {
            arquivo: "/imgs/fotos/IMG_5441.jpg",
            titulo: "Festa Fadas e Borboletas",
            categoria: "infantil",
            descricao: "Momentos que merecem ser lembrados."
        },

        {
            arquivo: "/imgs/fotos/IMG_6072.jpg",
            titulo: "Festa Guerreiras do K-Pop",
            categoria: "infantil",
            descricao: "Uma composição simples e linda que surpreende."
        },

         {
            arquivo: "/imgs/fotos/corporativo2.jpeg",
            titulo: "Guirlanda orgânica para evento corporativo",
            categoria: "corporativo",
            descricao: "Uma entrada especial para dias de eventos especiais em sua empresa."
        },
        

        {
            arquivo: "/imgs/fotos/charosaeverde.jpeg",
            titulo: "Chá Revelação",
            categoria: "especial",
            descricao: "Uma decoração especial para a revelação, em cores não tão óbvias."
        },

         {
            arquivo: "/imgs/fotos/adulto4.jpeg",
            titulo: "Festa ao ar livre",
            categoria: "especial",
            descricao: "Combinação perfeita de uma decoração ao ar livre e balões."
        },

        {
            arquivo: "/imgs/fotos/IMG_6408.jpg",
            titulo: "Festa Branca de Neve Baby",
            categoria: "infantil",
            descricao: "Balões lindos que transformam qualquer ambiente."
        },

       

        {
            arquivo: "/imgs/fotos/IMG_6447.jpg",
            titulo: "Decoração Corporativa",
            categoria: "corporativo",
            descricao: "Um cenario especial."
        },

       

        {
            arquivo: "/imgs/fotos/IMG_6557.jpg",
            titulo: "Festa Jardim Encantado",
            categoria: "infantil",
            descricao: "Decoração para momentos inesquecíveis."
        },

        


    ];


    // 2. Verifica se estamos na página da galeria
    // Isso impede que o código execute em páginas
    // que não possuem os elementos da galeria.

    const galeriaMasonry = document.getElementById("galeriaMasonry");

    if (galeriaMasonry) {

        const filtrosGaleria = document.querySelectorAll(".filtro-galeria");

        const galeriaVazia = document.getElementById("galeriaVazia");

        const lightbox = document.getElementById("galeriaLightbox");

        const imagemLightbox = document.getElementById("lightboxImagem");

        const tituloLightbox = document.getElementById("lightboxTitulo");

        const descricaoLightbox = document.getElementById("lightboxDescricao");

        const categoriaLightbox = document.getElementById("lightboxCategoria");

        const contadorLightbox = document.getElementById("lightboxContador");

        const favoritoLightbox = document.getElementById("lightboxFavorito");


        // 3. Caminho das fotografias
        // Como a galeria está em index/galeria/,
        // precisamos voltar duas pastas até chegar em imgs.

        const caminhoFotos = "";


        // 4. Favoritos
        // Utilizamos uma chave exclusiva para não
        // misturar favoritos com o histórico do simulador.

        const chaveFavoritos = "obalonista_favoritos";

        let favoritos = JSON.parse(
            localStorage.getItem(chaveFavoritos) || "[]"
        );


        // 5. Controle da fotografia aberta

        let fotoAtual = 0;

        let fotosExibidas = [...fotosGaleria];


        // 6. Salva os favoritos no navegador

        function salvarFavoritos() {

            localStorage.setItem(
                chaveFavoritos,
                JSON.stringify(favoritos)
            );

        }


        // 7. Monta os cards da galeria

        function renderizarGaleria(lista) {

            galeriaMasonry.innerHTML = "";

            galeriaVazia.hidden = lista.length > 0;

            lista.forEach((foto) => {

                const indiceOriginal = fotosGaleria.indexOf(foto);

                const card = document.createElement("article");

                card.className = "galeria-card";

                // Imagem
                const imagem = document.createElement("img");

                imagem.src = caminhoFotos + foto.arquivo;

                imagem.alt = `${foto.titulo.trim()} - Decoração com balões por O Balonista`;

                imagem.loading = "lazy";

                imagem.decoding = "async";


                // Botão de favorito
                const botaoFavorito = document.createElement("button");

                botaoFavorito.className = "galeria-card-favorito";

                botaoFavorito.type = "button";

                botaoFavorito.setAttribute(
                    "aria-label",
                    "Adicionar aos favoritos"
                );

                botaoFavorito.innerHTML = favoritos.includes(indiceOriginal)
                    ? "♥"
                    : "♡";

                if (favoritos.includes(indiceOriginal)) {

                    botaoFavorito.classList.add("favoritado");

                }


                // Sobreposição com o título
                const overlay = document.createElement("div");

                overlay.className = "galeria-card-overlay";

                const titulo = document.createElement("h3");

                titulo.textContent = foto.titulo;

                overlay.appendChild(titulo);


                // Montagem do card
                card.appendChild(imagem);

                card.appendChild(botaoFavorito);

                card.appendChild(overlay);


                // Abrir Lightbox ao clicar no card
                card.addEventListener("click", () => {

                    abrirLightbox(indiceOriginal);

                });


                // Favoritar sem abrir o Lightbox
                botaoFavorito.addEventListener("click", (evento) => {

                    evento.stopPropagation();

                    alternarFavorito(indiceOriginal);

                    aplicarFiltro(
                        document.querySelector(".filtro-galeria.ativo").dataset.filtro
                    );

                });


                galeriaMasonry.appendChild(card);

            });

        }


        // 8. Adiciona ou remove favoritos

        function alternarFavorito(indice) {

            if (favoritos.includes(indice)) {

                favoritos = favoritos.filter(
                    item => item !== indice
                );

            } else {

                favoritos.push(indice);

            }

            salvarFavoritos();

        }


        // 9. Aplica os filtros

        function aplicarFiltro(categoria) {

            let listaFiltrada;

            if (categoria === "todos") {

                listaFiltrada = fotosGaleria;

            } else if (categoria === "favoritos") {

                listaFiltrada = fotosGaleria.filter(
                    (foto, indice) => favoritos.includes(indice)
                );

            } else {

                listaFiltrada = fotosGaleria.filter(
                    foto => foto.categoria === categoria
                );

            }

            fotosExibidas = listaFiltrada;

            renderizarGaleria(listaFiltrada);

        }


        // 10. Eventos dos botões de filtro

        filtrosGaleria.forEach((botao) => {

            botao.addEventListener("click", () => {

                filtrosGaleria.forEach(item => {

                    item.classList.remove("ativo");

                });

                botao.classList.add("ativo");

                aplicarFiltro(botao.dataset.filtro);

            });

        });


        // 11. Abre a fotografia ampliada

        function abrirLightbox(indice) {

            fotoAtual = indice;

            atualizarLightbox();

            lightbox.classList.add("aberto");

            lightbox.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

        }


        // 12. Atualiza as informações do Lightbox

        function atualizarLightbox() {

            const foto = fotosGaleria[fotoAtual];

            imagemLightbox.src = caminhoFotos + foto.arquivo;

            imagemLightbox.alt = `${foto.titulo.trim()} - Decoração com balões por O Balonista`;

            tituloLightbox.textContent = foto.titulo;

            descricaoLightbox.textContent = foto.descricao;

            categoriaLightbox.textContent = foto.categoria;

            contadorLightbox.textContent =
                `${fotoAtual + 1} de ${fotosGaleria.length}`;


            // Atualiza o botão de favorito
            const estaFavoritada = favoritos.includes(fotoAtual);

            favoritoLightbox.textContent = estaFavoritada
                ? "♥ Remover dos favoritos"
                : "♡ Adicionar aos favoritos";

            favoritoLightbox.classList.toggle(
                "ativo",
                estaFavoritada
            );

        }


        // 13. Fecha o Lightbox

        function fecharLightbox() {

            lightbox.classList.remove("aberto");

            lightbox.setAttribute("aria-hidden", "true");

            document.body.style.overflow = "";

        }


        document.getElementById("lightboxFechar")
            .addEventListener("click", fecharLightbox);


        // Fecha ao clicar fora da imagem
        lightbox.addEventListener("click", (evento) => {

            if (evento.target === lightbox) {

                fecharLightbox();

            }

        });


        // 14. Navegação entre fotografias

        function proximaFoto() {

            fotoAtual = (fotoAtual + 1) % fotosGaleria.length;

            atualizarLightbox();

        }


        function fotoAnterior() {

            fotoAtual = (
                fotoAtual - 1 + fotosGaleria.length
            ) % fotosGaleria.length;

            atualizarLightbox();

        }


        document.getElementById("lightboxProxima")
            .addEventListener("click", proximaFoto);


        document.getElementById("lightboxAnterior")
            .addEventListener("click", fotoAnterior);


        // 15. Favoritar dentro do Lightbox

        favoritoLightbox.addEventListener("click", () => {

            alternarFavorito(fotoAtual);

            atualizarLightbox();

            // Atualiza a galeria se o filtro atual for favoritos
            const filtroAtivo = document.querySelector(
                ".filtro-galeria.ativo"
            );

            if (filtroAtivo) {

                aplicarFiltro(filtroAtivo.dataset.filtro);

            }

        });


        // 16. Atalhos do teclado
        // Esc fecha a fotografia.
        // Setas permitem navegar entre as imagens.

        document.addEventListener("keydown", (evento) => {

            if (!lightbox.classList.contains("aberto")) return;

            if (evento.key === "Escape") {

                fecharLightbox();

            }

            if (evento.key === "ArrowRight") {

                proximaFoto();

            }

            if (evento.key === "ArrowLeft") {

                fotoAnterior();

            }

        });


        // 17. Gesto de deslizar no celular

        let inicioToque = 0;

        imagemLightbox.addEventListener("touchstart", (evento) => {

            inicioToque = evento.changedTouches[0].screenX;

        }, { passive: true });


        imagemLightbox.addEventListener("touchend", (evento) => {

            const fimToque = evento.changedTouches[0].screenX;

            const diferenca = fimToque - inicioToque;

            if (Math.abs(diferenca) < 50) return;

            if (diferenca < 0) {

                proximaFoto();

            } else {

                fotoAnterior();

            }

        }, { passive: true });


        // 18. Inicia a galeria mostrando todas as fotografias

        renderizarGaleria(fotosGaleria);

    }

    // FIM DO BLOCO DA GALERIA
