"use strict";

/* =========================================================
   CONFIGURAÇÃO DO ENDPOINT DE ENVIO
   =========================================================
   Preencha FORM_ENDPOINT com a URL segura do seu backend/API
   para envio real dos dados (ex: "https://api.seudominio.com/cadastro").
   Enquanto estiver vazio, o envio é simulado localmente.
*/
// Exemplo com Google Apps Script (veja o arquivo apps-script.gs):
// const FORM_ENDPOINT = "https://script.google.com/macros/s/SEU_ID_AQUI/exec";
const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbwFo3_CyzDXaT9iWiMKDgDw52ayvdveSaRD8fq4McFuGwXlIcDlUTCY56bC8Q845Ihw/exec";

/* Se você tiver APENAS UM grupo do WhatsApp (para todos os municípios),
   preencha o link aqui. Nesse caso, o campo "Município" continua sendo
   coletado no cadastro (útil para saber de onde é cada pessoa), mas
   todo mundo é redirecionado para o mesmo grupo.
   Deixe em branco se preferir usar um link diferente por município
   (veja o objeto gruposPorMunicipio logo abaixo). */
const LINK_GRUPO_UNICO = "https://chat.whatsapp.com/EeGK0a0RF6h6FCTs19OAY6";

/* Lista dos municípios da Paraíba */
const municipiosParaiba = [
  "Água Branca", "Aguiar", "Alagoa Grande", "Alagoa Nova", "Alagoinha",
  "Alcantil", "Algodão de Jandaíra", "Alhandra", "Amparo", "Aparecida",
  "Araçagi", "Arara", "Araruna", "Areia", "Areia de Baraúnas", "Areial",
  "Aroeiras", "Assunção", "Baía da Traição", "Bananeiras", "Baraúna",
  "Barra de Santa Rosa", "Barra de Santana", "Barra de São Miguel",
  "Bayeux", "Belém", "Belém do Brejo do Cruz", "Bernardino Batista",
  "Boa Ventura", "Boa Vista", "Bom Jesus", "Bom Sucesso",
  "Bonito de Santa Fé", "Boqueirão", "Borborema", "Brejo do Cruz",
  "Brejo dos Santos", "Caaporã", "Cabaceiras", "Cabedelo",
  "Cachoeira dos Índios", "Cacimba de Areia", "Cacimba de Dentro",
  "Cacimbas", "Caiçara", "Cajazeiras", "Cajazeirinhas", "Caldas Brandão",
  "Camalaú", "Campina Grande", "Capim", "Caraúbas", "Carrapateira",
  "Casserengue", "Catingueira", "Catolé do Rocha", "Caturité", "Conceição",
  "Condado", "Conde", "Congo", "Coremas", "Coxixola",
  "Cruz do Espírito Santo", "Cubati", "Cuité", "Cuité de Mamanguape",
  "Cuitegi", "Curral de Cima", "Curral Velho", "Damião", "Desterro",
  "Diamante", "Dona Inês", "Duas Estradas", "Emas", "Esperança",
  "Fagundes", "Frei Martinho", "Gado Bravo", "Guarabira", "Gurinhém",
  "Gurjão", "Ibiara", "Igaracy", "Imaculada", "Ingá", "Itabaiana",
  "Itaporanga", "Itapororoca", "Itatuba", "Jacaraú", "Jericó",
  "João Pessoa", "Joca Claudino", "Juarez Távora", "Juazeirinho",
  "Junco do Seridó", "Juripiranga", "Juru", "Lagoa", "Lagoa de Dentro",
  "Lagoa Seca", "Lastro", "Livramento", "Logradouro", "Lucena",
  "Mãe d'Água", "Malta", "Mamanguape", "Manaíra", "Marcação", "Mari",
  "Marizópolis", "Massaranduba", "Mataraca", "Matinhas", "Mato Grosso",
  "Matureia", "Mogeiro", "Montadas", "Monte Horebe", "Monteiro",
  "Mulungu", "Natuba", "Nazarezinho", "Nova Floresta", "Nova Olinda",
  "Nova Palmeira", "Olho d'Água", "Olivedos", "Ouro Velho", "Parari",
  "Passagem", "Patos", "Paulista", "Pedra Branca", "Pedra Lavrada",
  "Pedras de Fogo", "Pedro Régis", "Piancó", "Picuí", "Pilar", "Pilões",
  "Pilõezinhos", "Pirpirituba", "Pitimbu", "Pocinhos", "Poço Dantas",
  "Poço de José de Moura", "Pombal", "Prata", "Princesa Isabel",
  "Puxinanã", "Queimadas", "Quixaba", "Remígio", "Riachão",
  "Riachão do Bacamarte", "Riachão do Poço", "Riacho de Santo Antônio",
  "Riacho dos Cavalos", "Rio Tinto", "Salgadinho", "Salgado de São Félix",
  "Santa Cecília", "Santa Cruz", "Santa Helena", "Santa Inês",
  "Santa Luzia", "Santa Rita", "Santa Terezinha", "Santana de Mangueira",
  "Santana dos Garrotes", "Santo André", "São Bentinho", "São Bento",
  "São Domingos", "São Domingos do Cariri", "São Francisco",
  "São João do Cariri", "São João do Rio do Peixe", "São João do Tigre",
  "São José da Lagoa Tapada", "São José de Caiana",
  "São José de Espinharas", "São José de Piranhas",
  "São José de Princesa", "São José do Bonfim",
  "São José do Brejo do Cruz", "São José do Sabugi",
  "São José dos Cordeiros", "São José dos Ramos", "São Mamede",
  "São Miguel de Taipu", "São Sebastião de Lagoa de Roça",
  "São Sebastião do Umbuzeiro", "São Vicente do Seridó", "Sapé",
  "Serra Branca", "Serra da Raiz", "Serra Grande", "Serra Redonda",
  "Serraria", "Sertãozinho", "Sobrado", "Solânea", "Soledade", "Sossêgo",
  "Sousa", "Sumé", "Tacima", "Taperoá", "Tavares", "Teixeira", "Tenório",
  "Triunfo", "Uiraúna", "Umbuzeiro", "Várzea", "Vieirópolis",
  "Vista Serrana", "Zabelê"
];

/* Cadastre aqui o link do grupo de WhatsApp/Telegram de cada município.
   Só é usado se LINK_GRUPO_UNICO acima estiver vazio.
   Gerado automaticamente a partir da lista acima, todos em branco —
   preencha apenas os que tiverem um grupo específico. */
const gruposPorEstado = municipiosParaiba.reduce(function (acumulado, municipio) {
  acumulado[municipio] = "";
  return acumulado;
}, {});

document.addEventListener("DOMContentLoaded", function () {
  initCustomSelect();
  initPhoneMask();
  initFormSubmit();
  initModal();
});

/* =========================================================
   UTILITÁRIO: sanitizar texto antes de exibir no DOM
   ========================================================= */
function sanitizeText(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.textContent;
}

/* =========================================================
   SELECT PERSONALIZADO DE ESTADOS
   ========================================================= */
function initCustomSelect() {
  const trigger = document.getElementById("estado-trigger");
  const optionsList = document.getElementById("select-options");
  const textoSelecionado = document.getElementById("estado-selecionado-texto");
  const inputEstado = document.getElementById("estado");
  const inputSigla = document.getElementById("siglaEstado");
  const wrapper = document.getElementById("custom-select");

  // Monta as opções dinamicamente (evita innerHTML com dados externos)
  municipiosParaiba.forEach(function (municipio, index) {
    const li = document.createElement("li");
    li.setAttribute("role", "option");
    li.setAttribute("id", "option-" + index);
    li.setAttribute("aria-selected", "false");
    li.setAttribute("tabindex", "-1");
    li.dataset.nome = municipio;

    const spanTexto = document.createElement("span");
    spanTexto.textContent = municipio;

    li.appendChild(spanTexto);
    optionsList.appendChild(li);
  });

  let opcoesAtivas = Array.from(optionsList.querySelectorAll("li"));
  let indiceAtivo = -1;

  function abrirMenu() {
    optionsList.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    document.addEventListener("click", fecharAoClicarFora);
  }

  function fecharMenu() {
    optionsList.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    indiceAtivo = -1;
    opcoesAtivas.forEach(function (li) { li.classList.remove("active"); });
    document.removeEventListener("click", fecharAoClicarFora);
  }

  function fecharAoClicarFora(event) {
    if (!wrapper.contains(event.target)) {
      fecharMenu();
    }
  }

  function selecionarEstado(li) {
    const nome = li.dataset.nome;

    textoSelecionado.textContent = nome;
    inputEstado.value = nome;
    inputSigla.value = "PB";

    opcoesAtivas.forEach(function (opt) {
      opt.setAttribute("aria-selected", opt === li ? "true" : "false");
    });

    fecharMenu();
    trigger.focus();
    limparErro("estado");
  }

  trigger.addEventListener("click", function () {
    if (optionsList.hidden) {
      abrirMenu();
    } else {
      fecharMenu();
    }
  });

  optionsList.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (li) {
      selecionarEstado(li);
    }
  });

  // Navegação por teclado
  trigger.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (optionsList.hidden) {
        abrirMenu();
      }
      indiceAtivo = Math.min(indiceAtivo + 1, opcoesAtivas.length - 1);
      focarOpcao();
    } else if (event.key === "Escape") {
      fecharMenu();
    }
  });

  optionsList.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      indiceAtivo = Math.min(indiceAtivo + 1, opcoesAtivas.length - 1);
      focarOpcao();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      indiceAtivo = Math.max(indiceAtivo - 1, 0);
      focarOpcao();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (indiceAtivo >= 0) {
        selecionarEstado(opcoesAtivas[indiceAtivo]);
      }
    } else if (event.key === "Escape") {
      fecharMenu();
      trigger.focus();
    }
  });

  function focarOpcao() {
    opcoesAtivas.forEach(function (li) { li.classList.remove("active"); });
    const opcao = opcoesAtivas[indiceAtivo];
    if (opcao) {
      opcao.classList.add("active");
      opcao.focus();
    }
  }
}

/* =========================================================
   MÁSCARA DE TELEFONE (WHATSAPP)
   ========================================================= */
function initPhoneMask() {
  const input = document.getElementById("whatsapp");

  input.addEventListener("input", function () {
    let numeros = input.value.replace(/\D/g, "").slice(0, 11);

    if (numeros.length > 10) {
      // Celular: (00) 00000-0000
      numeros = numeros.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    } else if (numeros.length > 6) {
      // Fixo: (00) 0000-0000
      numeros = numeros.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else if (numeros.length > 2) {
      numeros = numeros.replace(/(\d{2})(\d{0,5})/, "($1) $2");
    } else if (numeros.length > 0) {
      numeros = numeros.replace(/(\d{0,2})/, "($1");
    }

    input.value = numeros.trim().replace(/-$/, "");
  });
}

/* =========================================================
   VALIDAÇÕES
   ========================================================= */
function validarNome(valor) {
  const nomeTrim = valor.trim();
  if (nomeTrim.length < 3) {
    return "Digite um nome com pelo menos 3 caracteres.";
  }
  const partes = nomeTrim.split(/\s+/).filter(Boolean);
  if (partes.length < 2) {
    return "Digite nome e sobrenome.";
  }
  return "";
}

function validarEmail(valor) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(valor.trim())) {
    return "Digite um e-mail válido.";
  }
  return "";
}

function validarWhatsapp(valor) {
  const numeros = valor.replace(/\D/g, "");
  if (numeros.length !== 10 && numeros.length !== 11) {
    return "Digite um número válido com DDD.";
  }
  return "";
}

function validarEstado(valor) {
  if (!valor) {
    return "Selecione o seu município.";
  }
  return "";
}

function validarLgpd(checked) {
  if (!checked) {
    return "É necessário aceitar a Política de Privacidade.";
  }
  return "";
}

function mostrarErro(campo, mensagem) {
  const elementoCampo = document.getElementById(campo);
  const fieldGroup = elementoCampo ? elementoCampo.closest(".field-group") : null;
  const erroEl = document.getElementById("erro-" + campo);
  if (erroEl) {
    erroEl.textContent = mensagem;
  }
  if (fieldGroup) {
    fieldGroup.classList.toggle("has-error", Boolean(mensagem));
  }
}

function limparErro(campo) {
  mostrarErro(campo, "");
}

/* =========================================================
   ENVIO DO FORMULÁRIO
   ========================================================= */
function initFormSubmit() {
  const form = document.getElementById("signup-form");
  const btnSubmit = document.getElementById("btn-submit");
  const btnTextEl = btnSubmit.querySelector(".btn-text");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const whatsapp = document.getElementById("whatsapp").value;
    const estado = document.getElementById("estado").value;
    const siglaEstado = document.getElementById("siglaEstado").value;
    const lgpdChecked = document.getElementById("lgpd").checked;

    const erros = {
      nome: validarNome(nome),
      email: validarEmail(email),
      whatsapp: validarWhatsapp(whatsapp),
      estado: validarEstado(estado),
      lgpd: validarLgpd(lgpdChecked)
    };

    let primeiroCampoInvalido = null;

    Object.keys(erros).forEach(function (campo) {
      mostrarErro(campo, erros[campo]);
      if (erros[campo] && !primeiroCampoInvalido) {
        primeiroCampoInvalido = campo;
      }
    });

    if (primeiroCampoInvalido) {
      focarPrimeiroCampoInvalido(primeiroCampoInvalido);
      return;
    }

    enviarCadastro({
      nome: sanitizeText(nome.trim()),
      email: sanitizeText(email.trim()),
      whatsapp: sanitizeText(whatsapp.trim()),
      estado: sanitizeText(estado),
      siglaEstado: sanitizeText(siglaEstado),
      consentimentoLGPD: lgpdChecked,
      dataCadastro: new Date().toISOString(),
      origem: "landing-page-grupo-apoio"
    });
  });

  function focarPrimeiroCampoInvalido(campo) {
    if (campo === "estado") {
      document.getElementById("estado-trigger").focus();
    } else {
      document.getElementById(campo).focus();
    }
  }

  function enviarCadastro(dados) {
    btnSubmit.disabled = true;
    btnTextEl.textContent = "ENVIANDO...";

    if (FORM_ENDPOINT) {
      // Observação: ao usar Google Apps Script como FORM_ENDPOINT, o cabeçalho
      // é enviado como "text/plain" (em vez de "application/json") para evitar
      // que o navegador dispare uma requisição de pré-verificação (preflight)
      // via OPTIONS, que o Apps Script não responde. O corpo continua sendo
      // um JSON válido — o Apps Script faz o parse normalmente com JSON.parse().
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(dados)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Falha no envio do formulário (HTTP " + response.status + ").");
          }
          return response.json().catch(function () { return {}; });
        })
        .then(function () {
          onEnvioSucesso(dados.estado);
        })
        .catch(function (erro) {
          console.error("Erro ao enviar cadastro:", erro);
          onEnvioErro();
        });
    } else {
      // Simulação local de envio (sem endpoint configurado)
      console.log("Simulação de cadastro (FORM_ENDPOINT vazio):", dados);
      window.setTimeout(function () {
        onEnvioSucesso(dados.estado);
      }, 900);
    }
  }

  function onEnvioSucesso(municipio) {
    btnSubmit.disabled = false;
    btnTextEl.textContent = "ENTRE NO GRUPO!";

    const linkGrupo = LINK_GRUPO_UNICO || gruposPorEstado[municipio];
    resetarFormulario();

    if (linkGrupo) {
      // Redireciona automaticamente para o grupo do WhatsApp do município.
      // Usa a mesma aba (window.location.href) porque window.open()
      // dentro de um callback assíncrono (fetch/setTimeout) costuma ser
      // bloqueado pelos navegadores como pop-up indesejado.
      window.location.href = linkGrupo;
    } else {
      // Sem link cadastrado para o município: mostra apenas a confirmação.
      abrirModalSucesso(municipio);
    }
  }

  function onEnvioErro() {
    btnSubmit.disabled = false;
    btnTextEl.textContent = "ENTRE NO GRUPO!";
    const erroGeral = document.getElementById("erro-lgpd");
    if (erroGeral) {
      erroGeral.textContent = "Não foi possível enviar seu cadastro. Tente novamente.";
    }
  }

  function resetarFormulario() {
    form.reset();
    document.getElementById("estado").value = "";
    document.getElementById("siglaEstado").value = "";
    document.getElementById("estado-selecionado-texto").textContent = "Selecione seu município...";
    document.getElementById("select-options").hidden = true;
    document.getElementById("estado-trigger").setAttribute("aria-expanded", "false");

    Object.keys({ nome: 1, email: 1, whatsapp: 1, estado: 1, lgpd: 1 }).forEach(limparErro);
  }
}

/* =========================================================
   MODAL DE CONFIRMAÇÃO
   ========================================================= */
function initModal() {
  const overlay = document.getElementById("modal-overlay");
  const btnFechar = document.getElementById("btn-fechar-modal");

  btnFechar.addEventListener("click", fecharModal);

  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      fecharModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !overlay.hidden) {
      fecharModal();
    }
  });

  function fecharModal() {
    overlay.hidden = true;
  }
}

function abrirModalSucesso() {
  const overlay = document.getElementById("modal-overlay");
  const btnAcessarGrupo = document.getElementById("btn-acessar-grupo");

  // Este modal só é exibido quando não há link de WhatsApp cadastrado
  // para o estado selecionado (nesse caso o redirecionamento automático
  // não ocorre — veja onEnvioSucesso() em initFormSubmit).
  btnAcessarGrupo.hidden = true;
  btnAcessarGrupo.removeAttribute("href");

  overlay.hidden = false;

  const btnFechar = document.getElementById("btn-fechar-modal");
  btnFechar.focus();
}
