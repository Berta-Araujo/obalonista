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

    // Página Principal (Formulário de Contato e Seleção de Serviço)
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        const subjectField = document.getElementById("subject-field");
        const telField = document.getElementById("tel-field");
        const serviceField = document.getElementById("service-field");

        if (subjectField) {
            const hoje = new Date();
            const ano = hoje.getFullYear();
            const mes = String(hoje.getMonth() + 1).padStart(2, "0");
            const dia = String(hoje.getDate()).padStart(2, "0");
            subjectField.min = `${ano}-${mes}-${dia}`;
        }

        if (telField) {
            telField.addEventListener("input", () => {
                let digitos = telField.value.replace(/\D/g, "").slice(0, 11);
                if (digitos.length > 6) {
                    telField.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2, digitos.length === 11 ? 7 : 6)}-${digitos.slice(digitos.length === 11 ? 7 : 6)}`;
                } else if (digitos.length > 2) {
                    telField.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
                } else if (digitos.length > 0) {
                    telField.value = `(${digitos}`;
                }
            });
        }

        document.querySelectorAll(".js-selecionar-servico").forEach((botao) => {
            botao.addEventListener("click", () => {
                const servico = botao.dataset.servico;
                if (serviceField && servico) {
                    serviceField.value = servico;
                }
            });
        });

        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nome = document.getElementById("name-field").value.trim();
            const tel = document.getElementById("tel-field").value.trim();
            const servico = serviceField ? serviceField.value : "";
            const dataRaw = document.getElementById("subject-field").value;
            const mensagem = document.getElementById("message-field").value.trim();

            let dataFormatada = dataRaw;
            if (dataRaw && dataRaw.includes("-")) {
                const [ano, mes, dia] = dataRaw.split("-");
                dataFormatada = `${dia}/${mes}/${ano}`;
            }

            const linhaServico = servico ? `\nTipo de evento/decoração: ${servico}` : "";

            const texto = `Olá, Gabriel!

Meu nome é ${nome}
Telefone: ${tel}${linhaServico}
Data da Comemoração: ${dataFormatada}
Mensagem:
${mensagem}`;

            const numero = "5518991924483";
            const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

            window.open(url, "_blank", "noopener,noreferrer");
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
    const simuladorAlerta = document.getElementById('simuladorAlerta');

    if (btCalcular) {
        let valorEstimado = 0;
        let metrosBalao = 0;
        let descricaoColunas = '';
        let descricaoBalao = '';
        let larguraPainel = 0;
        let alturaPainel = 0;
        let simulacaoValida = false;

        function mostrarAlertaSimulador(mensagem, tipo = 'warning', incluirLinkWhatsapp = false) {
            if (!simuladorAlerta) return;
            simuladorAlerta.className = `alert alert-${tipo} mt-3 mb-0`;
            simuladorAlerta.textContent = mensagem;

            if (incluirLinkWhatsapp) {
                const quebra = document.createElement('div');
                quebra.className = 'mt-2';
                const link = document.createElement('a');
                const textoPersonalizado = 'Olá, Gabriel! Gostaria de solicitar um orçamento para um projeto personalizado de decoração com balões.';
                link.href = `https://wa.me/5518991924483?text=${encodeURIComponent(textoPersonalizado)}`;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.className = 'btn btn-whatsapp btn-sm mt-1';
                link.innerHTML = '<i class="bi bi-whatsapp me-1"></i> Solicitar projeto personalizado no WhatsApp';
                quebra.appendChild(link);
                simuladorAlerta.appendChild(quebra);
            }

            simuladorAlerta.hidden = false;
        }

        function ocultarAlertaSimulador() {
            if (simuladorAlerta) {
                simuladorAlerta.hidden = true;
            }
        }

        btCalcular.addEventListener('click', () => {
            larguraPainel = parseFloat(largura.value);
            alturaPainel = parseFloat(altura.value);
            const disposicao = colunas.value;
            const precoMetro = parseFloat(tipoBalao.value);

            resultado.style.display = 'none';
            simulacaoValida = false;
            ocultarAlertaSimulador();

            if (!Number.isFinite(larguraPainel) || !Number.isFinite(alturaPainel) || larguraPainel <= 0 || alturaPainel <= 0) {
                mostrarAlertaSimulador('Informe medidas válidas de largura e altura para o painel.');
                return;
            }

            if (disposicao === '') {
                mostrarAlertaSimulador('Selecione como deseja distribuir os balões.');
                return;
            }

            if (disposicao === '0') {
                mostrarAlertaSimulador(
                    'Projetos personalizados (arcos aéreos, balões suspensos ou cenários completos) precisam de avaliação individual para o melhor resultado.',
                    'info',
                    true
                );
                return;
            }

            if (tipoBalao.value === '') {
                mostrarAlertaSimulador('Selecione o tipo de balão desejado.');
                return;
            }

            if (disposicao === '1') {
                descricaoColunas = 'Uma coluna lateral';
                metrosBalao = alturaPainel;
            } else if (disposicao === '2') {
                descricaoColunas = 'Duas colunas laterais';
                metrosBalao = alturaPainel * 2;
            } else if (disposicao === 'arco') {
                descricaoColunas = 'Arco completo (duas laterais + topo)';
                metrosBalao = (alturaPainel * 2) + larguraPainel;
            }

            metrosBalao = Number(metrosBalao.toFixed(1));
            descricaoBalao = (precoMetro === 140) ? 'Cores tradicionais' : 'Cores customizadas ou metalizadas';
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
            localStorage.setItem('colunas', disposicao);
            localStorage.setItem('tipoBalao', precoMetro);
            localStorage.setItem('valorEstimado', valorEstimado);
            localStorage.setItem('dataSimulacao', new Date().toLocaleDateString('pt-BR'));

            mostrarHistorico();
            resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
                mostrarAlertaSimulador('Histórico apagado com sucesso.', 'success');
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
                window.open(url, '_blank', 'noopener,noreferrer');
            });
        }

        mostrarHistorico();
    }
});

// =====================================================
    // GALERIA O BALONISTA

    const fotosGaleria = [
        {
            arquivo: "/imgs/web/arco-entrada-fazendinha-mickey.jpg",
            titulo: "Arco de Entrada - Fazendinha do Mickey",
            categoria: "infantil",
            descricao: "Surpreenda seus convidados desde a entrada."
        },
        {
            arquivo: "/imgs/web/festa-fazendinha-mickey-baloes.jpg",
            titulo: "Fazendinha do Mickey",
            categoria: "infantil",
            descricao: "Paleta de cores que sai do óbvio e traz personalidade ao tema."
        },
        {
            arquivo: "/imgs/web/arco-organico-corporativo-clinica.jpg",
            titulo: "Decoração Corporativa",
            categoria: "corporativo",
            descricao: "Balões também transformam ambientes profissionais."
        },
        {
            arquivo: "/imgs/web/festa-bosque-baloes-suspensos.jpg",
            titulo: "Festa Bosque",
            categoria: "infantil",
            descricao: "Decoração linda com balões pendurados."
        },
        {
            arquivo: "/imgs/web/festa-adulto-baloes-metalizados.jpg",
            titulo: "Festa para Adultos",
            categoria: "especial",
            descricao: "Tons metalizados que trazem a elegância que seu evento precisa."
        },
        {
            arquivo: "/imgs/web/festa-infantil-gatinhos-baloes.jpg",
            titulo: "Festa Gatinhos",
            categoria: "infantil",
            descricao: "Detalhes especiais para celebrar em um tema lindo."
        },
        {
            arquivo: "/imgs/web/cha-de-bebe-clean-baloes-1.jpg",
            titulo: "Chá de Bebê Clean",
            categoria: "especial",
            descricao: "Cada detalhe faz parte da experiência."
        },
        {
            arquivo: "/imgs/web/festa-adulto-preto-dourado.jpg",
            titulo: "Festa para Adultos Preto e Dourado",
            categoria: "especial",
            descricao: "A combinação perfeita de preto e dourado."
        },
        {
            arquivo: "/imgs/web/cha-de-bebe-clean-baloes-2.jpg",
            titulo: "Chá de Bebê Clean - Detalhes",
            categoria: "especial",
            descricao: "Criatividade em cada composição."
        },
        {
            arquivo: "/imgs/web/arco-aereo-festa-bosque-menina.jpg",
            titulo: "Festa Bosque para Meninas",
            categoria: "infantil",
            descricao: "A beleza que um arco aéreo pode agregar ao seu evento!"
        },
        {
            arquivo: "/imgs/web/festa-infantil-futebol-baloes.jpg",
            titulo: "Festa Futebol",
            categoria: "infantil",
            descricao: "Cores vibrantes para uma festa inesquecível."
        },
        {
            arquivo: "/imgs/web/festa-fadas-borboletas-baloes.jpg",
            titulo: "Festa Fadas e Borboletas",
            categoria: "infantil",
            descricao: "Momentos que merecem ser lembrados."
        },
        {
            arquivo: "/imgs/web/festa-guerreiras-kpop-baloes.jpg",
            titulo: "Festa Guerreiras do K-Pop",
            categoria: "infantil",
            descricao: "Uma composição simples e linda que surpreende."
        },
        {
            arquivo: "/imgs/web/guirlanda-organica-corporativo.jpg",
            titulo: "Guirlanda orgânica para evento corporativo",
            categoria: "corporativo",
            descricao: "Uma entrada especial para dias de eventos especiais em sua empresa."
        },
        {
            arquivo: "/imgs/web/cha-revelacao-baloes-rosa-verde.jpg",
            titulo: "Chá Revelação",
            categoria: "especial",
            descricao: "Uma decoração especial para a revelação, em cores não tão óbvias."
        },
        {
            arquivo: "/imgs/web/festa-ar-livre-baloes.jpg",
            titulo: "Festa ao Ar Livre",
            categoria: "especial",
            descricao: "Combinação perfeita de uma decoração ao ar livre e balões."
        },
        {
            arquivo: "/imgs/web/festa-branca-de-neve-baby-baloes.jpg",
            titulo: "Festa Branca de Neve Baby",
            categoria: "infantil",
            descricao: "Balões lindos que transformam qualquer ambiente."
        },
        {
            arquivo: "/imgs/web/decoracao-corporativa-baloes.jpg",
            titulo: "Cenário Corporativo com Balões",
            categoria: "corporativo",
            descricao: "Um cenário especial para destacar sua marca."
        },
        {
            arquivo: "/imgs/web/festa-jardim-encantado-baloes.jpg",
            titulo: "Festa Jardim Encantado",
            categoria: "infantil",
            descricao: "Decoração para momentos inesquecíveis."
        }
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

        const orcamentoLightbox = document.getElementById("lightboxOrcamento");

        const barraFavoritos = document.getElementById("galeriaFavoritosCta");

        const textoFavoritos = document.getElementById("galeriaFavoritosTexto");

        const btnEnviarFavoritos = document.getElementById("btnEnviarFavoritos");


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

        function atualizarBarraFavoritos() {
            if (!barraFavoritos) return;
            const quantidade = favoritos.filter((i) => fotosGaleria[i]).length;
            barraFavoritos.hidden = quantidade === 0;
            if (textoFavoritos && quantidade > 0) {
                textoFavoritos.textContent = quantidade === 1
                    ? "Você favoritou 1 inspiração."
                    : `Você favoritou ${quantidade} inspirações.`;
            }
        }

        function salvarFavoritos() {

            localStorage.setItem(
                chaveFavoritos,
                JSON.stringify(favoritos)
            );

            atualizarBarraFavoritos();

        }

        if (btnEnviarFavoritos) {
            btnEnviarFavoritos.addEventListener("click", () => {
                const titulos = favoritos
                    .map((i) => fotosGaleria[i]?.titulo?.trim())
                    .filter(Boolean);
                if (titulos.length === 0) return;

                const listaTexto = titulos.map((t) => `- ${t}`).join("\n");
                const mensagem = `Olá, Gabriel! Escolhi estas inspirações na galeria do site O Balonista e gostaria de um orçamento:\n\n${listaTexto}`;
                window.open(`https://wa.me/5518991924483?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener,noreferrer");
            });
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

            const listaAtiva = fotosExibidas.length > 0 ? fotosExibidas : fotosGaleria;
            const posAtual = listaAtiva.indexOf(foto);
            const indiceExibido = posAtual >= 0 ? posAtual : fotoAtual;
            contadorLightbox.textContent =
                `${indiceExibido + 1} de ${listaAtiva.length}`;

            if (orcamentoLightbox) {
                const msg = `Olá, Gabriel! Vi a foto "${foto.titulo.trim()}" na galeria do site O Balonista e gostaria de um orçamento parecido.`;
                orcamentoLightbox.href = `https://wa.me/5518991924483?text=${encodeURIComponent(msg)}`;
            }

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


        // 14. Navegação entre fotografias (respeita o filtro ativo)

        function proximaFoto() {
            const listaAtiva = fotosExibidas.length > 0 ? fotosExibidas : fotosGaleria;
            const posAtual = listaAtiva.indexOf(fotosGaleria[fotoAtual]);
            const proximoItem = listaAtiva[(posAtual + 1) % listaAtiva.length];
            fotoAtual = fotosGaleria.indexOf(proximoItem);
            atualizarLightbox();
        }

        function fotoAnterior() {
            const listaAtiva = fotosExibidas.length > 0 ? fotosExibidas : fotosGaleria;
            const posAtual = listaAtiva.indexOf(fotosGaleria[fotoAtual]);
            const itemAnterior = listaAtiva[(posAtual - 1 + listaAtiva.length) % listaAtiva.length];
            fotoAtual = fotosGaleria.indexOf(itemAnterior);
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
        atualizarBarraFavoritos();

    }

    // FIM DO BLOCO DA GALERIA
