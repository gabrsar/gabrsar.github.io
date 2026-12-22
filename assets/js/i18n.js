(function () {
  const STORAGE_KEY = "gabrielSiteLanguage";
  const SUPPORTED_LANGUAGES = ["PT_BR", "EN_US"];

  const translations = {
    PT_BR: {
      "project.tools.label": "Dia a dia",
      "project.tools.text": "Um timer para focar, uma luz de tela cheia e um registro diário de medicamentos. Tudo fica no seu navegador.",
      "project.putsputs.label": "Música + imagem",
      "project.putsputs.text": "Escolha um visual e veja como ele reage ao som do computador, do microfone ou de um arquivo de áudio.",
      "project.avs.label": "Som + código",
      "project.avs.title": "AVS Lab",
      "project.avs.text": "Sua música virando paisagens, fractais e padrões. Explore os presets ou escreva o seu, direto no navegador.",
      "home.card.avs.label": "Som + código",
      "home.card.avs.title": "Veja a música acontecer",
      "home.card.avs.text": "Uma coleção de visuais que responde ao som. Para explorar, brincar ou criar seu próprio experimento.",
      "meta.home.description":
        "Site pessoal de Gabriel Saraiva: currículo, projetos e experimentos feitos por diversão.",
      "meta.home.ogDescription":
        "Currículo, projetos e experimentos de programação feitos por diversão.",
      "meta.projects.title": "Projetos - Gabriel Saraiva",
      "meta.projects.description":
        "Projetos e experimentos online de Gabriel Saraiva.",
      "meta.resume.title": "Currículo - Gabriel Saraiva",
      "meta.resume.description": "Currículo em PDF de Gabriel Saraiva.",
      "meta.fabrication.title": "3D Printing - Gabriel Saraiva",
      "meta.fabrication.description":
        "Projetos de impressão 3D, modelagem CAD e pequenas soluções físicas de Gabriel Saraiva.",
      "nav.projects": "Projetos",
      "nav.cheatsheet": "Cheat sheet",
      "home.card.cheatsheet.title": "Aprender explorando",
      "home.card.cheatsheet.text": "Referências rápidas e ferramentas interativas para entender matemática na prática.",
      "nav.resume": "Currículo",
      "nav.back": "Voltar",
      "nav.github": "GitHub",
      "nav.linkedin": "LinkedIn",
      "nav.language": "Translate to English",
      "nav.main": "Navegação principal",
      "skip.content": "Pular para o conteúdo",
      "life.about.prefix": "Isso é um",
      "life.about.suffix": ".",
      "life.controlsLabel": "Controles do jogo",
      "life.pause": "Pause (space)",
      "life.play": "Play (space)",
      "life.tpsDown": "TPS -(,)",
      "life.tpsUp": "TPS +(.)",
      "life.tpsReset": "Reset TPS (enter)",
      "life.tpsLabel": "TPS {value}",
      "life.hint.space": "Espaço",
      "life.result.space": "Pause",
      "home.eyebrow": "Software, algoritmos, e outras coisas estranhas...",
      "home.title.hello": "Oi.",
      "home.title.welcome": "Bem vindo.",
      "home.intro":
        "Sou apaixonado em resolver problemas complexos e entender como as coisas realmente funcionam. Uso isso para desenvolver soluções reais, eficientes e robustas, às vezes, com software.",
      "home.intro.links":
        "Caso você esteja procurando meu currículo ou queira entrar em contato, tem um link ali em cima!",
      "home.routesLabel": "Rotas do site",
      "home.card.resume.label": "Currículo",
      "home.card.resume.title": "Um pouco do que eu já fiz",
      "home.card.resume.text":
        "Tem muito mais coisas, mas isso é o que cabe em duas páginas rsrs.",
      "home.card.projects.label": "Projetos",
      "home.card.projects.title": "Experimentos",
      "home.card.projects.text":
        "Coisas que eu fiz para me divertir, dar risada ou porque fiquei curioso no meio de uma conversa de bar.",
      "home.card.linkedin.label": "Contato",
      "home.card.linkedin.title": "LinkedIn",
      "home.card.linkedin.text":
        "O jeito mais simples de falar comigo e pedir e-mail ou telefone.",
      "home.card.github.label": "Código",
      "home.card.github.title": "GitHub",
      "home.card.github.text":
        "Onde ficam meus repositórios, experimentos e algumas ideias em andamento.",
      "home.card.instagram.label": "Astronomia",
      "home.card.instagram.title": "Olha No Céu",
      "home.card.instagram.text":
        "Um projeto que tenho no meu tempo livre. Ótimo para conhecer gente nova.",
      "home.card.printables.label": "Fabricação",
      "home.card.printables.title": "3D Printing",
      "home.card.printables.text":
        "Uma coleção de peças, modelos CAD, suportes e pequenas soluções físicas para ideias que escaparam da tela.",
      "home.note.label": "Nota",
      "home.note.day": "Tenha um ótimo dia. :)",
      "footer.made":
        "Feito com IA, mas pedido com carinho e ajustado por um humano.",
      "footer.made.short": "Feito com IA, mas pedido com carinho.",
      "footer.cordialityLabel": "Cordialidade com o Codex",
      "footer.cordialityTooltip":
        "Cordialidade com o Codex: 4,5/5 ★★★★⯨. Métrica criada pelo assistente, sem alterações do Gabriel. Direto, colaborativo e bem-humorado; perdeu alguns pontinhos por xingamentos ocasionais ao código, mas não ao assistente.",
      "projects.eyebrow": "Projetos",
      "projects.title": "Experimentos",
      "projects.intro":
        "Coisas que eu fiz para me divertir ou dar risada, ou porque eu fiquei curioso de como seria no meio de uma conversa de bar...",
      "project.goes.label": "Desktop",
      "project.goes.title": "GOES Wallpaper",
      "project.goes.text":
        "Um programa que deixa seu papel de parede com foto da Terra em tempo real, usando dados dos satélites GOES/NOAA.",
      "project.lightning.label": "Canvas",
      "project.lightning.title": "Lightning Drawer",
      "project.lightning.text":
        "Um desenho generativo de raios, ramificações e flashes de céu.",
      "project.unit.label": "Matemática",
      "project.unit.title": "Unit Circle",
      "project.unit.text":
        "As seis funções trigonométricas, com círculo interativo, gráficos e explicações na Cheat sheet.",
      "project.infinite.label": "Generativo",
      "project.infinite.title": "Infinite Drawer",
      "project.infinite.text":
        "Uma curva que continua desenhando e passeando pela tela.",
      "project.birthday.label": "Presente",
      "project.birthday.title": "Birthday Balloons",
      "project.birthday.text":
        "Uma pequena cena animada de aniversário com balões e tipografia colorida.",
      "project.monkey.label": "3D",
      "project.monkey.title": "Monkey Spinner",
      "project.monkey.text":
        "Um experimento WEBGL/p5.js com um modelo 3D girando no espaço.",
      "resume.eyebrow": "Currículo",
      "resume.title": "Um pouco do que eu já fiz.",
      "resume.intro":
        "Algumas pessoas e empresas preferem uma versão em PDF do currículo, então deixei uma cópia por aqui também. O conteúdo é bem parecido com o que está no LinkedIn, só com um pouco mais de cuidado na apresentação. Para conversar ou pedir meus dados de contato, é só me chamar por lá.",
      "resume.actionsLabel": "Ações do currículo",
      "resume.download": "Download",
      "resume.fullscreen": "Tela cheia",
      "resume.exitFullscreen": "Sair da tela cheia",
      "resume.exit": "Sair",
      "resume.viewerLabel": "Visualizador do currículo em PDF",
      "resume.page1": "Página 1",
      "resume.page2": "Página 2",
      "resume.page1Alt": "Página 1 do currículo de Gabriel Saraiva",
      "resume.page2Alt": "Página 2 do currículo de Gabriel Saraiva",
      "fabrication.eyebrow": "Fabricação",
      "fabrication.intro":
        "Adoro construir coisas, resolver problemas. Com impressão 3D e modelagem CAD eu tenho muita motivação e diversão. Aqui algumas das coisas que eu já fiz...",
      "fabrication.profileLabel": "Perfil",
      "fabrication.item.minipa": "Case Gridfinity Para o Minipa ET-1002",
      "fabrication.item.necklace": "Porta Colar",
      "fabrication.item.caliper":
        "Case Gridfinity Para Paquimetro MTX e outro paquimetro genérico",
      "fabrication.item.gridfinityGenerator":
        "Gerador de Gridfinity Importável para o OnShape",
      "fabrication.item.gridfinityGeneratorText":
        "Um gerador para importar via Derived tool e ajustar configurações sem deixar scripts bagunçando o workspace.",
      "fabrication.item.lttScrewdriver": "LTT ScrewDriver Gridfinity case",
      "fabrication.item.showerRubber":
        "Borrachinha de reparo de registro de chuveiro (TPU)",
      "fabrication.item.conduitCap": "Tampa de Eletroduto",
      "fabrication.item.filamentHolder": "Suporte de rolo de filamento",
      "fabrication.item.airExhaust": "Exaustor de Ar",
      "fabrication.item.wolfbox": "Gridfinity para WolfBox MF-50",
      "fabrication.item.wardrobeOrnament": "Enfeite de Guardaroupas",
      "fabrication.item.printerDuct":
        "Duto de exaustão de Ar para impressora 3D",
      "fabrication.item.tableLegConnector":
        "Conector de Perna de mesa dobrável",
      "fabrication.item.lowProfileLunchboxLid":
        "Tampa de marmita de baixo perfil",
      "fabrication.item.lowProfileLunchboxLidText":
        "Para caber melhor na geladeira.",
      "fabrication.item.fanAdapter":
        "Adaptador de FAN 120MM para duto de exaustão",
      "fabrication.item.shimanoReplacement":
        "Replacement part para Molinete da Shimano",
    },
    EN_US: {
      "project.tools.label": "Everyday tools",
      "project.tools.text": "A focus timer, a full-screen light and a daily medication log. Everything stays in your browser.",
      "project.putsputs.label": "Music + visuals",
      "project.putsputs.text": "Pick a visual and watch it react to audio from your computer, microphone or a file.",
      "project.avs.label": "Sound + code",
      "project.avs.title": "AVS Lab",
      "project.avs.text": "Your music becomes landscapes, fractals and patterns. Explore the presets or write your own, right in your browser.",
      "home.card.avs.label": "Sound + code",
      "home.card.avs.title": "Watch music take shape",
      "home.card.avs.text": "A collection of visuals that responds to sound. Explore, play, or create your own experiment.",
      "meta.home.description":
        "Gabriel Saraiva's personal site: resume, projects, and experiments built for fun.",
      "meta.home.ogDescription":
        "Resume, projects, and programming experiments built for fun.",
      "meta.projects.title": "Projects - Gabriel Saraiva",
      "meta.projects.description":
        "Online projects and experiments by Gabriel Saraiva.",
      "meta.resume.title": "Resume - Gabriel Saraiva",
      "meta.resume.description": "Gabriel Saraiva's PDF resume.",
      "meta.fabrication.title": "3D Printing - Gabriel Saraiva",
      "meta.fabrication.description":
        "Gabriel Saraiva's 3D printing projects, CAD models, and small physical problem-solving pieces.",
      "nav.projects": "Projects",
      "nav.cheatsheet": "Cheat sheet",
      "home.card.cheatsheet.title": "Learn by exploring",
      "home.card.cheatsheet.text": "Quick references and interactive tools to understand mathematics through exploration.",
      "nav.resume": "Resume",
      "nav.back": "Back",
      "nav.github": "GitHub",
      "nav.linkedin": "LinkedIn",
      "nav.language": "Traduzir para português",
      "nav.main": "Main navigation",
      "skip.content": "Skip to content",
      "life.about.prefix": "This is a",
      "life.about.suffix": ".",
      "life.controlsLabel": "Game controls",
      "life.pause": "Pause (space)",
      "life.play": "Play (space)",
      "life.tpsDown": "TPS -(,)",
      "life.tpsUp": "TPS +(.)",
      "life.tpsReset": "Reset TPS (enter)",
      "life.tpsLabel": "TPS {value}",
      "life.hint.space": "Space",
      "life.result.space": "Pause",
      "home.eyebrow":
        "Software, algorithms, and other strange little things...",
      "home.title.hello": "Hi.",
      "home.title.welcome": "Welcome.",
      "home.intro":
        "I love solving complex problems and understanding how things really work. I use that to build real, efficient, robust solutions, sometimes with software.",
      "home.intro.links":
        "If you are looking for my resume or want to get in touch, there is a link up there!",
      "home.routesLabel": "Site links",
      "home.card.resume.label": "Resume",
      "home.card.resume.title": "A bit of what I have done",
      "home.card.resume.text":
        "There is a lot more, but this is what fits in two pages.",
      "home.card.projects.label": "Projects",
      "home.card.projects.title": "Experiments",
      "home.card.projects.text":
        "Things I made for fun, for a laugh, or because I got curious during a bar conversation.",
      "home.card.linkedin.label": "Contact",
      "home.card.linkedin.title": "LinkedIn",
      "home.card.linkedin.text":
        "The easiest way to reach me and ask for my email or phone number.",
      "home.card.github.label": "Code",
      "home.card.github.title": "GitHub",
      "home.card.github.text":
        "Where my repositories, experiments, and a few ongoing ideas live.",
      "home.card.instagram.label": "Astronomy",
      "home.card.instagram.title": "Olha No Céu",
      "home.card.instagram.text":
        "A project I keep in my free time. Great for meeting new people.",
      "home.card.printables.label": "Fabrication",
      "home.card.printables.title": "3D Printing",
      "home.card.printables.text":
        "A collection of parts, CAD models, supports, and small physical solutions for ideas that escaped the screen.",
      "home.note.label": "Note",
      "home.note.day": "Have a great day. :)",
      "footer.made":
        "Made with AI, but requested with care and adjusted by a human.",
      "footer.made.short": "Made with AI, but requested with care.",
      "footer.cordialityLabel": "Cordiality with Codex",
      "footer.cordialityTooltip":
        "Cordiality with Codex: 4.5/5 ★★★★⯨. Metric created by the assistant, with no edits from Gabriel. Direct, collaborative, and funny; a few points off for occasional swearing at the code, but not at the assistant.",
      "projects.eyebrow": "Projects",
      "projects.title": "Experiments",
      "projects.intro":
        "Things I made for fun or for a laugh, or because I got curious about an idea in the middle of a bar conversation...",
      "project.goes.label": "Desktop",
      "project.goes.title": "GOES Wallpaper",
      "project.goes.text":
        "A program that sets your wallpaper to a real-time Earth image using GOES/NOAA satellite data.",
      "project.lightning.label": "Canvas",
      "project.lightning.title": "Lightning Drawer",
      "project.lightning.text":
        "A generative drawing of lightning, branching paths, and sky flashes.",
      "project.unit.label": "Math",
      "project.unit.title": "Unit Circle",
      "project.unit.text":
        "All six trigonometric functions, with an interactive circle, graphs, and explanations in the Cheat sheet.",
      "project.infinite.label": "Generative",
      "project.infinite.title": "Infinite Drawer",
      "project.infinite.text":
        "A curve that keeps drawing and wandering across the screen.",
      "project.birthday.label": "Gift",
      "project.birthday.title": "Birthday Balloons",
      "project.birthday.text":
        "A small animated birthday scene with balloons and colorful typography.",
      "project.monkey.label": "3D",
      "project.monkey.title": "Monkey Spinner",
      "project.monkey.text":
        "A WEBGL/p5.js experiment with a 3D model spinning in space.",
      "resume.eyebrow": "Resume",
      "resume.title": "A bit of what I have done.",
      "resume.intro":
        "Some people and companies prefer a PDF version of a resume, so I keep a copy here too. The content is very close to what is on LinkedIn, just presented with a little more care. If you want to talk or need my contact details, just say hi there.",
      "resume.actionsLabel": "Resume actions",
      "resume.download": "Download",
      "resume.fullscreen": "Fullscreen",
      "resume.exitFullscreen": "Exit fullscreen",
      "resume.exit": "Exit",
      "resume.viewerLabel": "PDF resume viewer",
      "resume.page1": "Page 1",
      "resume.page2": "Page 2",
      "resume.page1Alt": "Page 1 of Gabriel Saraiva's resume",
      "resume.page2Alt": "Page 2 of Gabriel Saraiva's resume",
      "fabrication.eyebrow": "Fabrication",
      "fabrication.intro":
        "I love building things and solving problems. 3D printing and CAD modeling give me a lot of motivation and joy. Here are some of the things I have made...",
      "fabrication.profileLabel": "Profile",
      "fabrication.item.minipa": "Gridfinity case for the Minipa ET-1002",
      "fabrication.item.necklace": "Necklace holder",
      "fabrication.item.caliper":
        "Gridfinity case for an MTX caliper and another generic caliper",
      "fabrication.item.gridfinityGenerator":
        "Importable Gridfinity generator for OnShape",
      "fabrication.item.gridfinityGeneratorText":
        "A generator designed to be imported through the Derived tool, so configurations can be adjusted without leaving scripts cluttering the workspace.",
      "fabrication.item.lttScrewdriver": "LTT Screwdriver Gridfinity case",
      "fabrication.item.showerRubber": "Shower valve repair rubber piece (TPU)",
      "fabrication.item.conduitCap": "Electrical conduit cap",
      "fabrication.item.filamentHolder": "Filament spool holder",
      "fabrication.item.airExhaust": "Air exhaust",
      "fabrication.item.wolfbox": "Gridfinity case for WolfBox MF-50",
      "fabrication.item.wardrobeOrnament": "Wardrobe ornament",
      "fabrication.item.printerDuct": "Air exhaust duct for a 3D printer",
      "fabrication.item.tableLegConnector": "Folding table leg connector",
      "fabrication.item.lowProfileLunchboxLid": "Low-profile lunchbox lid",
      "fabrication.item.lowProfileLunchboxLidText":
        "Made to fit better in the fridge.",
      "fabrication.item.fanAdapter": "120MM fan adapter for an exhaust duct",
      "fabrication.item.shimanoReplacement":
        "Replacement part for a Shimano fishing reel",
    },
  };

  function browserLanguage() {
    return (navigator.language || "").toLowerCase().startsWith("pt")
      ? "PT_BR"
      : "EN_US";
  }

  function selectedLanguage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(stored) ? stored : browserLanguage();
  }

  function interpolate(value, replacements = {}) {
    return Object.entries(replacements).reduce(
      (text, [key, replacement]) =>
        text.replaceAll(`{${key}}`, String(replacement)),
      value,
    );
  }

  function translate(key, replacements) {
    const language = selectedLanguage();
    return interpolate(
      translations[language]?.[key] || translations.EN_US[key] || key,
      replacements,
    );
  }

  function applyTranslations() {
    const language = selectedLanguage();
    document.documentElement.lang = language === "PT_BR" ? "pt-BR" : "en-US";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = translate(element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(",").forEach((entry) => {
        const [attribute, key] = entry.split(":").map((part) => part.trim());
        if (attribute && key) {
          element.setAttribute(attribute, translate(key));
        }
      });
    });

    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      const nextLanguage = language === "PT_BR" ? "EN_US" : "PT_BR";
      button.textContent = nextLanguage === "PT_BR" ? "🇧🇷" : "🇺🇸";
      button.setAttribute("aria-label", translate("nav.language"));
      button.setAttribute("title", translate("nav.language"));
    });

    document.dispatchEvent(
      new CustomEvent("site-language-change", { detail: { language } }),
    );
  }

  function toggleLanguage() {
    const nextLanguage = selectedLanguage() === "PT_BR" ? "EN_US" : "PT_BR";
    localStorage.setItem(STORAGE_KEY, nextLanguage);
    applyTranslations();
  }

  window.SiteI18n = {
    apply: applyTranslations,
    language: selectedLanguage,
    t: translate,
    toggle: toggleLanguage,
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.addEventListener("click", toggleLanguage);
    });
    applyTranslations();
  });
})();
