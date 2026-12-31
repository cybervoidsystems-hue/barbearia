/* =========================================================================
 *  BARBEARIA — SCRIPT DA PÁGINA PÚBLICA (PRONTO PARA GITHUB PAGES)
 * ========================================================================= */

/**
 * =========================================================================
 *  DADOS DE EXEMPLO (FALLBACK SEM BANCO DE DADOS)
 * =========================================================================
 *  Exibidos imediatamente ao abrir o site e sempre que o Firebase não
 *  estiver configurado, falhar ou demorar para responder.
 */

(function (B) {
  const { NOME_DA_BARBEARIA } = B.config;

  const DEMO_INFO = {
    nome: NOME_DA_BARBEARIA,
    slogan: 'Tradição no corte, precisão na navalha.',
    heroTitulo: 'Corte de respeito, sem pressa e sem erro.',
    heroSubtitulo:
      'Ofício clássico de barbearia, toalha quente e acabamento impecável no detalhe. Veja nossos serviços e chame no WhatsApp.',
    heroFotoUrl: '',
    heroFotoAlt: 'Ambiente clássico da barbearia',
    sobreTitulo: 'Um lugar feito para quem valoriza o bom corte.',
    sobreTexto:
      'Nascida com a proposta de resgatar o ritmo da barbearia tradicional sem abrir mão do olhar contemporâneo, cada atendimento é feito com atenção total ao seu estilo, formato de rosto e rotina. Tesoura afiada, navalha precisa, café passado e conversa boa — do jeito que sempre deveria ser.',
    sobreFotoUrl: '',
    sobreFotoAlt: 'Interior da barbearia tradicional',
    endereco: 'Rua Exemplo das Tesouras, 148 — Centro',
    cidadeEstado: 'São Paulo — SP · CEP 01000-000',
    referencia: 'Próximo à praça central, com estacionamento conveniado.',
    mapaQuery: 'Praça da Sé, São Paulo, SP',
    mapaEmbedUrl: '',
    whatsapp: '5511999999999',
    whatsappMensagem: 'Olá! Vim pelo site e gostaria de mais informações sobre os serviços.',
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    tiktok: '',
    anoFundacao: '2018',
  };

  const DEMO_SERVICOS = [
    {
      id: 'corte',
      nome: 'Corte',
      preco: 55,
      duracao: 40,
      descricao:
        'Corte personalizado na tesoura ou máquina, com lavagem, finalização com pomada e alinhamento natural.',
      fotoUrl: '',
      blurSeed: 'corte',
      ordem: 1,
      destaque: true,
    },
    {
      id: 'barba',
      nome: 'Barba',
      preco: 45,
      duracao: 35,
      descricao:
        'Modelagem completa com toalha quente, espuma cremosa, navalha precisa e pós-barba hidratante.',
      fotoUrl: '',
      blurSeed: 'barba',
      ordem: 2,
      destaque: false,
    },
    {
      id: 'corte-e-barba',
      nome: 'Corte e Barba',
      preco: 90,
      duracao: 70,
      descricao:
        'Experiência completa da casa: corte sob medida somado à barboterapia com toalha quente e acabamento fino.',
      fotoUrl: '',
      blurSeed: 'combo',
      ordem: 3,
      destaque: true,
    },
    {
      id: 'sobrancelha',
      nome: 'Sobrancelha',
      preco: 20,
      duracao: 15,
      descricao:
        'Limpeza e alinhamento discreto na navalha ou pinça, preservando o desenho natural do rosto.',
      fotoUrl: '',
      blurSeed: 'sobrancelha',
      ordem: 4,
      destaque: false,
    },
    {
      id: 'pezinho',
      nome: 'Pezinho',
      preco: 25,
      duracao: 15,
      descricao:
        'Acabamento limpo na nuca, laterais e contorno para manter o corte alinhado entre uma visita e outra.',
      fotoUrl: '',
      blurSeed: 'pezinho',
      ordem: 5,
      destaque: false,
    },
  ];

  const DEMO_HORARIOS = {
    dias: [
      { dia: 'segunda', label: 'Segunda-feira', aberto: false, abre: '09:00', fecha: '19:00' },
      { dia: 'terca', label: 'Terça-feira', aberto: true, abre: '09:00', fecha: '20:00' },
      { dia: 'quarta', label: 'Quarta-feira', aberto: true, abre: '09:00', fecha: '20:00' },
      { dia: 'quinta', label: 'Quinta-feira', aberto: true, abre: '09:00', fecha: '20:00' },
      { dia: 'sexta', label: 'Sexta-feira', aberto: true, abre: '09:00', fecha: '21:00' },
      { dia: 'sabado', label: 'Sábado', aberto: true, abre: '09:00', fecha: '18:00' },
      { dia: 'domingo', label: 'Domingo', aberto: false, abre: '09:00', fecha: '13:00' },
    ],
    feriados: [],
    observacao: 'Atendimento por ordem de chegada ou consulta prévia pelo WhatsApp.',
  };

  const DEMO_GALERIA = [
    {
      id: 'gal-1',
      legenda: 'Degradê navalhado com acabamento natural',
      fotoUrl: '',
      blurSeed: 'galeria-1',
      formato: 'tall',
      ordem: 1,
    },
    {
      id: 'gal-2',
      legenda: 'Barboterapia com toalha quente e navalha',
      fotoUrl: '',
      blurSeed: 'galeria-2',
      formato: 'wide',
      ordem: 2,
    },
    {
      id: 'gal-3',
      legenda: 'Bancada clássica e ferramentas de precisão',
      fotoUrl: '',
      blurSeed: 'galeria-3',
      formato: 'square',
      ordem: 3,
    },
    {
      id: 'gal-4',
      legenda: 'Corte social na tesoura',
      fotoUrl: '',
      blurSeed: 'galeria-4',
      formato: 'square',
      ordem: 4,
    },
    {
      id: 'gal-5',
      legenda: 'Contorno limpo e alinhamento de barba',
      fotoUrl: '',
      blurSeed: 'galeria-5',
      formato: 'wide',
      ordem: 5,
    },
    {
      id: 'gal-6',
      legenda: 'Detalhes do nosso espaço',
      fotoUrl: '',
      blurSeed: 'galeria-6',
      formato: 'square',
      ordem: 6,
    },
  ];

  function clonar(obj) {
    if (typeof structuredClone === 'function') {
      return structuredClone(obj);
    }
    return JSON.parse(JSON.stringify(obj));
  }

  function criarEstadoDemoInicial() {
    return {
      info: clonar(DEMO_INFO),
      servicos: clonar(DEMO_SERVICOS),
      horarios: clonar(DEMO_HORARIOS),
      galeria: clonar(DEMO_GALERIA),
    };
  }

  B.demoData = {
    DEMO_INFO,
    DEMO_SERVICOS,
    DEMO_HORARIOS,
    DEMO_GALERIA,
    criarEstadoDemoInicial,
  };
})(window.Barbearia);

/**
 * Utilitários de formatação, segurança XSS e links.
 */

(function (B) {
  function escapeHtml(texto) {
    const str = String(texto ?? '');
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatarPreco(valor) {
    const numero = Number(valor);
    if (Number.isNaN(numero)) return 'R$ 0';
    return numero.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: numero % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    });
  }

  function formatarDuracao(minutos) {
    const m = Number(minutos);
    if (!Number.isFinite(m) || m <= 0) return '';
    if (m < 60) return `~${m} min`;
    const h = Math.floor(m / 60);
    const resto = m % 60;
    if (resto === 0) return `~${h}h`;
    return `~${h}h ${resto} min`;
  }

  function limparDigitos(valor) {
    return String(valor ?? '').replace(/\D/g, '');
  }

  function formatarTelefone(numero) {
    let d = limparDigitos(numero);
    if (d.startsWith('55') && d.length >= 12) d = d.slice(2);
    if (d.length === 11) {
      return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    }
    if (d.length === 10) {
      return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    }
    return numero || '';
  }

  function montarLinkWhatsApp(numero, mensagem) {
    let d = limparDigitos(numero);
    if (!d) return '#contato';
    if (d.length === 10 || d.length === 11) {
      d = `55${d}`;
    }
    const base = `https://wa.me/${d}`;
    if (!mensagem) return base;
    return `${base}?text=${encodeURIComponent(mensagem)}`;
  }

  function urlSegura(url) {
    const str = String(url ?? '').trim();
    if (!str) return '';
    if (str.startsWith('data:image/')) return str;
    try {
      const parsed = new URL(str);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
      return '';
    } catch {
      return '';
    }
  }

  function montarEmbedMapa(info) {
    const custom = urlSegura(info && info.mapaEmbedUrl);
    if (custom && custom.includes('google.com/maps/embed')) {
      return custom;
    }
    const consulta = String((info && (info.mapaQuery || info.endereco)) || '').trim();
    if (!consulta) return '';
    return `https://maps.google.com/maps?q=${encodeURIComponent(consulta)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  function formatarBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${Math.round(kb)} KB`;
    return `${(kb / 1024).toFixed(1).replace('.', ',')} MB`;
  }

  function formatarDataBR(isoDate) {
    if (!isoDate || typeof isoDate !== 'string') return '';
    const partes = isoDate.split('-');
    if (partes.length !== 3) return isoDate;
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  function gerarIdSimples(prefixo) {
    const p = prefixo || 'item';
    return `${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  B.format = {
    escapeHtml,
    formatarPreco,
    formatarDuracao,
    limparDigitos,
    formatarTelefone,
    montarLinkWhatsApp,
    urlSegura,
    montarEmbedMapa,
    formatarBytes,
    formatarDataBR,
    gerarIdSimples,
  };
})(window.Barbearia);

/**
 * Cálculo em tempo real do status "Aberto agora" / "Fechado agora"
 * considerando fuso horário do Brasil e feriados/dias fechados cadastrados.
 */

(function (B) {
  const { FUSO_HORARIO } = B.config;

  const MAPA_DIAS_EN = {
    Sun: 'domingo',
    Mon: 'segunda',
    Tue: 'terca',
    Wed: 'quarta',
    Thu: 'quinta',
    Fri: 'sexta',
    Sat: 'sabado',
  };

  const ORDEM_SEMANA = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];

  function obterAgoraNoFuso(fuso, dataBase) {
    const tz = fuso || FUSO_HORARIO;
    const base = dataBase || new Date();
    try {
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        weekday: 'short',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const parts = {};
      fmt.formatToParts(base).forEach((p) => {
        parts[p.type] = p.value;
      });
      const hora = parts.hour === '24' ? 0 : Number(parts.hour);
      const minuto = Number(parts.minute);
      return {
        diaKey: MAPA_DIAS_EN[parts.weekday] || ORDEM_SEMANA[base.getDay()],
        isoData: `${parts.year}-${parts.month}-${parts.day}`,
        minutosAtuais: hora * 60 + minuto,
      };
    } catch {
      const h = base.getHours();
      const m = base.getMinutes();
      const yyyy = base.getFullYear();
      const mm = String(base.getMonth() + 1).padStart(2, '0');
      const dd = String(base.getDate()).padStart(2, '0');
      return {
        diaKey: ORDEM_SEMANA[base.getDay()],
        isoData: `${yyyy}-${mm}-${dd}`,
        minutosAtuais: h * 60 + m,
      };
    }
  }

  function paraMinutos(horaStr) {
    if (!horaStr || typeof horaStr !== 'string') return 0;
    const partes = horaStr.split(':').map(Number);
    const h = Number.isFinite(partes[0]) ? partes[0] : 0;
    const m = Number.isFinite(partes[1]) ? partes[1] : 0;
    return h * 60 + m;
  }

  function calcularStatusHorario(horarios) {
    const dias = Array.isArray(horarios && horarios.dias) ? horarios.dias : [];
    const feriados = Array.isArray(horarios && horarios.feriados) ? horarios.feriados : [];
    const agora = obterAgoraNoFuso(FUSO_HORARIO, new Date());

    const feriadoHoje = feriados.find((f) => f.data === agora.isoData) || null;
    if (feriadoHoje) {
      return {
        aberto: false,
        rotulo: 'Fechado agora',
        detalhe: feriadoHoje.motivo
          ? `Fechado hoje · ${feriadoHoje.motivo}`
          : 'Fechado hoje (feriado)',
        diaAtualKey: agora.diaKey,
        feriadoHoje,
      };
    }

    const infoHoje = dias.find((d) => d.dia === agora.diaKey);
    if (infoHoje && infoHoje.aberto) {
      const inicio = paraMinutos(infoHoje.abre);
      const fim = paraMinutos(infoHoje.fecha);
      const abertoAgora = agora.minutosAtuais >= inicio && agora.minutosAtuais < fim;

      if (abertoAgora) {
        return {
          aberto: true,
          rotulo: 'Aberto agora',
          detalhe: `Hoje atendemos até ${infoHoje.fecha}`,
          diaAtualKey: agora.diaKey,
          feriadoHoje: null,
        };
      }

      if (agora.minutosAtuais < inicio) {
        return {
          aberto: false,
          rotulo: 'Fechado agora',
          detalhe: `Abre hoje às ${infoHoje.abre}`,
          diaAtualKey: agora.diaKey,
          feriadoHoje: null,
        };
      }
    }

    const idxAtual = ORDEM_SEMANA.indexOf(agora.diaKey);
    for (let offset = 1; offset <= 7; offset++) {
      const proxKey = ORDEM_SEMANA[(idxAtual + offset) % 7];
      const dataProx = new Date();
      dataProx.setDate(dataProx.getDate() + offset);
      const isoProx = obterAgoraNoFuso(FUSO_HORARIO, dataProx).isoData;
      const ehFeriado = feriados.some((f) => f.data === isoProx);
      const proxDia = dias.find((d) => d.dia === proxKey);

      if (proxDia && proxDia.aberto && !ehFeriado) {
        const nomeDia =
          offset === 1 ? 'amanhã' : proxDia.label.toLowerCase().replace('-feira', '');
        return {
          aberto: false,
          rotulo: 'Fechado agora',
          detalhe: `Abre ${nomeDia} às ${proxDia.abre}`,
          diaAtualKey: agora.diaKey,
          feriadoHoje: null,
        };
      }
    }

    return {
      aberto: false,
      rotulo: 'Fechado agora',
      detalhe: 'Consulte nossos horários pelo WhatsApp',
      diaAtualKey: agora.diaKey,
      feriadoHoje: null,
    };
  }

  B.hours = {
    calcularStatusHorario,
    obterAgoraNoFuso,
  };
})(window.Barbearia);

/**
 * Componente reutilizável de imagem com placeholder borrado (efeito Medium/Instagram).
 *
 * - Quando existe uma URL real (`src`) e ela carrega com sucesso, mostra a foto com transição suave.
 * - Quando não existe foto (ou se falhar ao carregar), mostra manchas orgânicas borradas
 *   exclusivamente nos tons da paleta: preto carvão, marrom escuro, dourado queimado e creme quente.
 */

(function (B) {
  const { escapeHtml, urlSegura } = B.format;

  const COMPOSICOES = {
    hero: [
      'radial-gradient(65% 60% at 22% 30%, #4E3422 0%, transparent 72%)',
      'radial-gradient(50% 55% at 78% 24%, rgba(185, 148, 80, 0.50) 0%, transparent 70%)',
      'radial-gradient(58% 58% at 68% 76%, #3A2518 0%, transparent 72%)',
      'radial-gradient(45% 45% at 15% 82%, rgba(232, 218, 194, 0.28) 0%, transparent 70%)',
      'radial-gradient(42% 40% at 50% 48%, rgba(185, 148, 80, 0.25) 0%, transparent 74%)',
      'linear-gradient(135deg, #161513 0%, #241912 48%, #141210 100%)',
    ],
    corte: [
      'radial-gradient(68% 65% at 25% 28%, rgba(232, 218, 194, 0.72) 0%, transparent 68%)',
      'radial-gradient(60% 62% at 78% 26%, rgba(185, 148, 80, 0.65) 0%, transparent 70%)',
      'radial-gradient(65% 65% at 55% 82%, #3B2619 0%, transparent 72%)',
      'radial-gradient(50% 50% at 18% 78%, #1D1A16 0%, transparent 70%)',
      'linear-gradient(145deg, #2D1E14 0%, #4C3423 52%, #1C1915 100%)',
    ],
    barba: [
      'radial-gradient(62% 62% at 72% 28%, rgba(232, 218, 194, 0.62) 0%, transparent 68%)',
      'radial-gradient(68% 60% at 22% 42%, #523522 0%, transparent 72%)',
      'radial-gradient(56% 56% at 62% 80%, rgba(185, 148, 80, 0.68) 0%, transparent 70%)',
      'radial-gradient(50% 50% at 15% 86%, #181613 0%, transparent 70%)',
      'linear-gradient(160deg, #1A1714 0%, #3A2519 48%, #261C15 100%)',
    ],
    combo: [
      'radial-gradient(60% 60% at 50% 20%, rgba(185, 148, 80, 0.72) 0%, transparent 66%)',
      'radial-gradient(65% 65% at 18% 65%, rgba(232, 218, 194, 0.54) 0%, transparent 70%)',
      'radial-gradient(65% 65% at 84% 72%, #332116 0%, transparent 70%)',
      'radial-gradient(45% 45% at 48% 58%, #593B25 0%, transparent 70%)',
      'linear-gradient(125deg, #171512 0%, #2C1F16 55%, #161513 100%)',
    ],
    sobrancelha: [
      'radial-gradient(64% 64% at 32% 72%, rgba(232, 218, 194, 0.70) 0%, transparent 70%)',
      'radial-gradient(58% 58% at 75% 30%, #4A3222 0%, transparent 70%)',
      'radial-gradient(54% 54% at 62% 62%, rgba(185, 148, 80, 0.58) 0%, transparent 70%)',
      'radial-gradient(48% 48% at 20% 20%, #1C1916 0%, transparent 70%)',
      'linear-gradient(155deg, #221B15 0%, #3D2B1E 48%, #181613 100%)',
    ],
    pezinho: [
      'radial-gradient(62% 62% at 76% 68%, rgba(185, 148, 80, 0.62) 0%, transparent 70%)',
      'radial-gradient(60% 60% at 24% 30%, #463021 0%, transparent 72%)',
      'radial-gradient(56% 56% at 54% 22%, rgba(232, 218, 194, 0.60) 0%, transparent 68%)',
      'radial-gradient(52% 52% at 18% 82%, #171614 0%, transparent 72%)',
      'linear-gradient(135deg, #191714 0%, #312319 52%, #1F1B17 100%)',
    ],
    sobre: [
      'radial-gradient(68% 62% at 28% 24%, rgba(232, 218, 194, 0.64) 0%, transparent 68%)',
      'radial-gradient(60% 62% at 76% 36%, rgba(185, 148, 80, 0.58) 0%, transparent 70%)',
      'radial-gradient(64% 64% at 62% 84%, #3E281B 0%, transparent 72%)',
      'radial-gradient(48% 48% at 16% 74%, #1C1915 0%, transparent 72%)',
      'linear-gradient(150deg, #1A1815 0%, #462F1F 46%, #1D1A16 100%)',
    ],
  };

  function hashSeed(seed) {
    const s = String(seed || 'barbearia');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function obterGradienteBlur(seed) {
    if (seed && COMPOSICOES[seed]) {
      return COMPOSICOES[seed].join(', ');
    }

    const h = hashSeed(seed);
    const paleta = [
      'rgba(232, 218, 194, 0.68)',
      'rgba(185, 148, 80, 0.64)',
      'rgba(86, 56, 36, 0.92)',
      'rgba(50, 34, 24, 0.96)',
      'rgba(22, 21, 19, 0.95)',
    ];

    const p1 = { x: 18 + (h % 35), y: 18 + ((h >> 3) % 35) };
    const p2 = { x: 58 + ((h >> 5) % 32), y: 16 + ((h >> 7) % 40) };
    const p3 = { x: 25 + ((h >> 9) % 52), y: 62 + ((h >> 11) % 28) };
    const p4 = { x: 10 + ((h >> 13) % 25), y: 58 + ((h >> 15) % 30) };
    const ang = 115 + (h % 70);

    const c1 = paleta[h % 2];
    const c2 = paleta[(h + 1) % 3];
    const c3 = paleta[2 + ((h >> 2) % 2)];
    const c4 = paleta[4];

    return [
      `radial-gradient(64% 62% at ${p1.x}% ${p1.y}%, ${c1} 0%, transparent 70%)`,
      `radial-gradient(60% 58% at ${p2.x}% ${p2.y}%, ${c2} 0%, transparent 70%)`,
      `radial-gradient(66% 62% at ${p3.x}% ${p3.y}%, ${c3} 0%, transparent 72%)`,
      `radial-gradient(50% 50% at ${p4.x}% ${p4.y}%, ${c4} 0%, transparent 74%)`,
      `linear-gradient(${ang}deg, #181613 0%, #312218 52%, #1D1A16 100%)`,
    ].join(', ');
  }

  function renderBlurImage(opcoes) {
    const {
      src = '',
      alt = '',
      seed = 'corte',
      className = '',
      loading = 'lazy',
      animate = false,
      overlay = '',
    } = opcoes || {};

    const safeSrc = urlSegura(src);
    const safeAlt = escapeHtml(alt);
    const bg = obterGradienteBlur(seed);
    const classes = ['blur-image', animate ? 'blur-image--animate' : '', className]
      .filter(Boolean)
      .join(' ');

    return `
      <div class="${classes}" data-blur-root>
        <div class="blur-image__mesh" style="background-image: ${bg};" aria-hidden="true"></div>
        <div class="blur-image__grain" aria-hidden="true"></div>
        ${
          safeSrc
            ? `<img class="blur-image__img" src="${escapeHtml(safeSrc)}" alt="${safeAlt}" loading="${loading}" decoding="async" />`
            : `<span class="sr-only">${safeAlt || 'Espaço reservado para fotografia'}</span>`
        }
        ${overlay}
      </div>
    `;
  }

  function createBlurImage(opcoes) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = renderBlurImage(opcoes).trim();
    const el = wrapper.firstElementChild;
    hidratarBlurImages(el);
    return el;
  }

  function hidratarBlurImages(root) {
    const alvo = root || document;
    const escopo =
      alvo instanceof Element
        ? [alvo, ...alvo.querySelectorAll('[data-blur-root]')]
        : [...alvo.querySelectorAll('[data-blur-root]')];
    const roots = escopo.filter((el) => el.hasAttribute && el.hasAttribute('data-blur-root'));

    for (const el of roots) {
      const img = el.querySelector('.blur-image__img');
      if (!img || img.dataset.blurBound === '1') continue;
      img.dataset.blurBound = '1';

      const marcarCarregada = () => {
        if (img.naturalWidth > 0) {
          el.classList.add('is-loaded');
        } else {
          el.classList.remove('is-loaded');
          img.remove();
        }
      };

      if (img.complete) {
        marcarCarregada();
      } else {
        img.addEventListener('load', marcarCarregada, { once: true });
        img.addEventListener(
          'error',
          () => {
            el.classList.remove('is-loaded');
            img.remove();
          },
          { once: true }
        );
      }
    }
  }

  B.blurImage = {
    obterGradienteBlur,
    renderBlurImage,
    createBlurImage,
    hidratarBlurImages,
  };
})(window.Barbearia);

/**
 * Ícones SVG em traço fino e detalhes gráficos tradicionais de barbearia.
 */

(function (B) {
  const ICONS = {
    scissors: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="6" cy="6" r="3"/>
        <circle cx="6" cy="18" r="3"/>
        <line x1="20" y1="4" x2="8.12" y2="15.88"/>
        <line x1="14.47" y1="14.48" x2="20" y2="20"/>
        <line x1="8.12" y1="8.12" x2="12" y2="12"/>
      </svg>`,

    razor: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 18.5L13.5 9l2.5 2.5L6.5 21a1.77 1.77 0 0 1-2.5-2.5Z"/>
        <path d="M13.5 9l4.2-4.2a1.8 1.8 0 0 1 2.55 0l.45.45-4.7 6.25"/>
        <path d="M11 11.5l1.5 1.5"/>
        <line x1="16.5" y1="5.5" x2="19" y2="8"/>
      </svg>`,

    barberPole: (cls = 'barber-pole-svg') => `
      <svg class="${cls}" viewBox="0 0 28 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <clipPath id="poleGlass">
            <rect x="7" y="14" width="14" height="48" rx="2"/>
          </clipPath>
        </defs>
        <circle cx="14" cy="5" r="3" stroke="#B99450" stroke-width="1.2" fill="none"/>
        <path d="M5 14C5 10.5 8.5 8 14 8C19.5 8 23 10.5 23 14H5Z" stroke="#B99450" stroke-width="1.2" fill="#231E1A"/>
        <line x1="4" y1="14" x2="24" y2="14" stroke="#B99450" stroke-width="1.3"/>
        <rect x="7" y="14" width="14" height="48" fill="#1C1916"/>
        <g clip-path="url(#poleGlass)">
          <path d="M2 20L26 6M2 32L26 18M2 44L26 30M2 56L26 42M2 68L26 54" stroke="#E8DAC2" stroke-width="3.2" stroke-opacity="0.88"/>
          <path d="M2 26L26 12M2 38L26 24M2 50L26 36M2 62L26 48M2 74L26 60" stroke="#6E3D28" stroke-width="3.2"/>
          <path d="M2 14L26 0" stroke="#6E3D28" stroke-width="3.2"/>
        </g>
        <rect x="7" y="14" width="14" height="48" stroke="#B99450" stroke-width="1.15" fill="none"/>
        <line x1="10" y1="16" x2="10" y2="60" stroke="#F3ECE0" stroke-opacity="0.22" stroke-width="1"/>
        <line x1="4" y1="62" x2="24" y2="62" stroke="#B99450" stroke-width="1.3"/>
        <path d="M5 62C5 65.5 8.5 68 14 68C19.5 68 23 65.5 23 62H5Z" stroke="#B99450" stroke-width="1.2" fill="#231E1A"/>
        <circle cx="14" cy="71" r="2.8" stroke="#B99450" stroke-width="1.2" fill="none"/>
      </svg>`,

    whatsapp: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        <path d="M9.6 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.3l.7 1.6c.1.2 0 .4-.1.6l-.4.5c-.1.1-.2.3-.1.5.4.8 1.1 1.5 1.9 1.9.2.1.4 0 .5-.1l.5-.5c.2-.1.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.5c0 .3-.1.6-.4.8-.5.3-1.2.4-1.8.2-2-.6-3.7-2.2-4.7-4.1-.4-.8-.6-1.7-.2-2.5z" fill="currentColor" stroke="none"/>
      </svg>`,

    clock: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <polyline points="12 7 12 12 15.5 14"/>
      </svg>`,

    mapPin: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>`,

    instagram: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>`,

    facebook: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>`,

    music: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 18V5l12-2v13"/>
        <circle cx="6" cy="18" r="3"/>
        <circle cx="18" cy="16" r="3"/>
      </svg>`,

    arrowRight: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12"/>
        <polyline points="12 5 19 12 12 19"/>
      </svg>`,

    arrowUpRight: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="7" y1="17" x2="17" y2="7"/>
        <polyline points="7 7 17 7 17 17"/>
      </svg>`,

    chevronLeft: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="15 18 9 12 15 6"/>
      </svg>`,

    chevronRight: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="9 18 15 12 9 6"/>
      </svg>`,

    close: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>`,

    menu: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true">
        <line x1="4" y1="7" x2="20" y2="7"/>
        <line x1="4" y1="12" x2="20" y2="12"/>
        <line x1="8" y1="17" x2="20" y2="17"/>
      </svg>`,

    expand: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="15 3 21 3 21 9"/>
        <polyline points="9 21 3 21 3 15"/>
        <line x1="21" y1="3" x2="14" y2="10"/>
        <line x1="3" y1="21" x2="10" y2="14"/>
      </svg>`,

    edit: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>
      </svg>`,

    trash: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="3 6 5 6 21 6"/>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
        <path d="M10 11v6"/>
        <path d="M14 11v6"/>
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
      </svg>`,

    plus: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>`,

    upload: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="17 8 12 3 7 8"/>
        <line x1="12" y1="3" x2="12" y2="15"/>
      </svg>`,

    logout: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        <polyline points="16 17 21 12 16 7"/>
        <line x1="21" y1="12" x2="9" y2="12"/>
      </svg>`,

    info: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <line x1="12" y1="16" x2="12" y2="12"/>
        <line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>`,

    image: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>`,

    check: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"/>
      </svg>`,

    google: (cls = 'icon') => `
      <svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c6.9 0 9.6-4.8 9.6-7.3 0-.5-.1-.9-.1-1.3H12z"/>
        <path fill="#34A853" d="M3.3 7.5l3.2 2.4C7.4 7.7 9.5 6 12 6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2 8.2 2.2 4.9 4.4 3.3 7.5z"/>
        <path fill="#FBBC05" d="M12 21.8c2.6 0 4.9-.9 6.5-2.4l-3-2.5c-.8.6-1.9 1-3.5 1-3.9 0-5.2-2.5-5.5-3.8l-3.2 2.5c1.6 3.1 4.9 5.2 8.7 5.2z"/>
        <path fill="#4285F4" d="M21.6 14.5c0-.5-.1-.9-.1-1.3H12v3.9h5.5c-.3 1.2-1 2.2-2 2.9l3 2.5c1.8-1.6 3.1-4.1 3.1-8z"/>
      </svg>`,
  };

  B.ICONS = ICONS;
})(window.Barbearia);

/**
 * Lightbox acessível para visualização ampliada da galeria.
 */

(function (B) {
  const { renderBlurImage, hidratarBlurImages } = B.blurImage;
  const ICONS = B.ICONS;

  let modalEl = null;
  let itensAtuais = [];
  let indiceAtual = 0;
  let ultimoFoco = null;

  function garantirModal() {
    if (modalEl) return modalEl;

    modalEl = document.createElement('div');
    modalEl.className = 'lightbox';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-label', 'Visualização ampliada da galeria');
    modalEl.hidden = true;

    modalEl.innerHTML = `
      <div class="lightbox__backdrop" data-lb-close></div>
      <div class="lightbox__dialog">
        <button type="button" class="lightbox__close" data-lb-close aria-label="Fechar visualização">
          ${ICONS.close('icon')}
        </button>
        <button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Foto anterior">
          ${ICONS.chevronLeft('icon')}
        </button>
        <figure class="lightbox__figure">
          <div class="lightbox__media" data-lb-media></div>
          <figcaption class="lightbox__caption">
            <span data-lb-caption></span>
            <span class="lightbox__counter" data-lb-counter></span>
          </figcaption>
        </figure>
        <button type="button" class="lightbox__nav lightbox__nav--next" data-lb-next aria-label="Próxima foto">
          ${ICONS.chevronRight('icon')}
        </button>
      </div>
    `;

    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', (e) => {
      if (e.target.closest('[data-lb-close]')) fecharLightbox();
      if (e.target.closest('[data-lb-prev]')) navegar(-1);
      if (e.target.closest('[data-lb-next]')) navegar(1);
    });

    document.addEventListener('keydown', (e) => {
      if (!modalEl || modalEl.hidden) return;
      if (e.key === 'Escape') fecharLightbox();
      if (e.key === 'ArrowLeft') navegar(-1);
      if (e.key === 'ArrowRight') navegar(1);
    });

    return modalEl;
  }

  function renderAtual() {
    const item = itensAtuais[indiceAtual];
    if (!item || !modalEl) return;

    const media = modalEl.querySelector('[data-lb-media]');
    const caption = modalEl.querySelector('[data-lb-caption]');
    const counter = modalEl.querySelector('[data-lb-counter]');
    const btnPrev = modalEl.querySelector('[data-lb-prev]');
    const btnNext = modalEl.querySelector('[data-lb-next]');

    media.innerHTML = renderBlurImage({
      src: item.fotoUrl,
      alt: item.legenda || 'Foto da galeria',
      seed: item.blurSeed || item.id,
      className: 'lightbox__blur',
      loading: 'eager',
    });
    hidratarBlurImages(media);

    caption.textContent = item.legenda || 'Trabalho realizado na casa';
    counter.textContent = `${indiceAtual + 1} / ${itensAtuais.length}`;

    const multi = itensAtuais.length > 1;
    btnPrev.hidden = !multi;
    btnNext.hidden = !multi;
  }

  function navegar(delta) {
    if (itensAtuais.length <= 1) return;
    indiceAtual = (indiceAtual + delta + itensAtuais.length) % itensAtuais.length;
    renderAtual();
  }

  function abrirLightbox(itens, indiceInicial) {
    if (!Array.isArray(itens) || itens.length === 0) return;
    garantirModal();
    ultimoFoco = document.activeElement;
    itensAtuais = itens;
    const idx = Number.isFinite(indiceInicial) ? indiceInicial : 0;
    indiceAtual = Math.max(0, Math.min(idx, itens.length - 1));
    renderAtual();

    modalEl.hidden = false;
    requestAnimationFrame(() => modalEl.classList.add('is-open'));
    document.body.classList.add('no-scroll');
    const closeBtn = modalEl.querySelector('.lightbox__close');
    if (closeBtn) closeBtn.focus();
  }

  function fecharLightbox() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      if (modalEl) modalEl.hidden = true;
      if (ultimoFoco && typeof ultimoFoco.focus === 'function') {
        ultimoFoco.focus();
      }
    }, 220);
  }

  B.lightbox = { abrirLightbox, fecharLightbox };
})(window.Barbearia);

/**
 * =========================================================================
 *  CAMADA DE DADOS E AUTENTICAÇÃO (Firebase + Fallback Imediato de Exemplo)
 * =========================================================================
 *  - Lê dados locais/exemplo instantaneamente (0ms, funciona mesmo em file://).
 *  - Quando o Firebase está configurado E o site está em http/https:
 *      busca dados do Firestore com limite de tempo (timeout).
 *      Se falhar ou demorar, mantém automaticamente os dados de exemplo.
 */

(function (B) {
  const { COLECOES, DEMO_STORAGE_KEY, EMAIL_DO_DONO, FIREBASE_TIMEOUT_MS } = B.config;
  const { FIREBASE_CONFIG, isFirebaseConfigurado } = B.firebaseConfig;
  const { criarEstadoDemoInicial } = B.demoData;
  const { gerarIdSimples } = B.format;

  const FIREBASE_VERSION = '10.14.1';
  let fbPromise = null;

  function ehProtocoloWeb() {
    return location.protocol === 'http:' || location.protocol === 'https:';
  }

  function modoFirebaseAtivo() {
    return isFirebaseConfigurado() && ehProtocoloWeb();
  }

  function emailEhDono(email) {
    if (!email) return false;
    return email.trim().toLowerCase() === EMAIL_DO_DONO.trim().toLowerCase();
  }

  function comTimeout(promise, ms) {
    const limite = ms || FIREBASE_TIMEOUT_MS || 4000;
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Tempo limite ao conectar ao Firebase.')), limite);
      }),
    ]).finally(() => clearTimeout(timer));
  }

  async function carregarFirebase() {
    if (!modoFirebaseAtivo()) return null;
    if (fbPromise) return fbPromise;

    fbPromise = comTimeout(
      (async () => {
        const [appMod, authMod, dbMod, stMod] = await Promise.all([
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`),
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-auth.js`),
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`),
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-storage.js`),
        ]);

        const app = appMod.getApps().length
          ? appMod.getApp()
          : appMod.initializeApp(FIREBASE_CONFIG);

        const auth = authMod.getAuth(app);
        const db = dbMod.getFirestore(app);
        const storage = stMod.getStorage(app);

        return { app, auth, db, storage, authMod, dbMod, stMod };
      })(),
      FIREBASE_TIMEOUT_MS
    ).catch((err) => {
      fbPromise = null;
      throw err;
    });

    return fbPromise;
  }

  /* -----------------------------------------------------------------------
   *  HELPERS DO MODO EXEMPLO (localStorage com fallback em memória)
   * ----------------------------------------------------------------------- */
  function lerEstadoDemo() {
    try {
      const bruto = localStorage.getItem(DEMO_STORAGE_KEY);
      if (bruto) {
        const parsed = JSON.parse(bruto);
        if (parsed && parsed.info && Array.isArray(parsed.servicos) && parsed.horarios) {
          return parsed;
        }
      }
    } catch {
      // localStorage pode ser bloqueado em certos contextos
    }
    return criarEstadoDemoInicial();
  }

  function salvarEstadoDemo(estado) {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(estado));
    } catch {
      throw new Error(
        'Limite de armazenamento local atingido. Em produção, as fotos vão para o Firebase Storage.'
      );
    }
  }

  function resetarEstadoDemo() {
    const inicial = criarEstadoDemoInicial();
    salvarEstadoDemo(inicial);
    return inicial;
  }

  function ordenarPorOrdem(lista) {
    return [...(lista || [])].sort(
      (a, b) =>
        (a.ordem ?? 999) - (b.ordem ?? 999) ||
        String(a.nome || a.legenda || '').localeCompare(String(b.nome || b.legenda || ''))
    );
  }

  /**
   * Leitura SÍNCRONA instantânea dos dados de exemplo/locais.
   * Usada na primeira pintura da página para NUNCA ficar carregando.
   */
  function carregarDadosLocais() {
    const demo = lerEstadoDemo();
    return {
      origem: 'demo',
      info: demo.info,
      servicos: ordenarPorOrdem(demo.servicos),
      horarios: demo.horarios,
      galeria: ordenarPorOrdem(demo.galeria),
    };
  }

  /**
   * Tenta carregar do Firebase com timeout curto; se não estiver configurado,
   * estiver aberto em file://, falhar ou demorar, retorna os dados de exemplo.
   */
  async function carregarTodosDados() {
    if (!modoFirebaseAtivo()) {
      return carregarDadosLocais();
    }

    try {
      const fb = await carregarFirebase();
      const { db, dbMod } = fb;
      const { collection, doc, getDoc, getDocs } = dbMod;

      const [geralSnap, horariosSnap, servicosSnap, galeriaSnap] = await comTimeout(
        Promise.all([
          getDoc(doc(db, COLECOES.configuracoes, COLECOES.docGeral)),
          getDoc(doc(db, COLECOES.configuracoes, COLECOES.docHorarios)),
          getDocs(collection(db, COLECOES.servicos)),
          getDocs(collection(db, COLECOES.galeria)),
        ]),
        FIREBASE_TIMEOUT_MS
      );

      const fallback = criarEstadoDemoInicial();

      const info = geralSnap.exists()
        ? { ...fallback.info, ...geralSnap.data() }
        : fallback.info;

      const horarios = horariosSnap.exists()
        ? { ...fallback.horarios, ...horariosSnap.data() }
        : fallback.horarios;

      const servicos = servicosSnap.empty
        ? fallback.servicos
        : ordenarPorOrdem(servicosSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      const galeria = galeriaSnap.empty
        ? fallback.galeria
        : ordenarPorOrdem(galeriaSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      return {
        origem: 'firebase',
        info,
        servicos,
        horarios,
        galeria,
        bancoVazio: servicosSnap.empty && !geralSnap.exists(),
      };
    } catch (err) {
      console.warn('Firebase indisponível ou lento — mantendo dados de exemplo:', err);
      const local = carregarDadosLocais();
      return {
        ...local,
        erroLeitura: (err && err.message) || 'Não foi possível conectar ao Firebase.',
      };
    }
  }

  /* -----------------------------------------------------------------------
   *  AUTENTICAÇÃO (GOOGLE SIGN-IN + VERIFICAÇÃO ESTRITA DO E-MAIL)
   * ----------------------------------------------------------------------- */
  async function observarAutenticacao(callback) {
    if (!modoFirebaseAtivo()) {
      callback(null);
      return function () {};
    }

    try {
      const { auth, authMod } = await carregarFirebase();
      return authMod.onAuthStateChanged(auth, (user) => {
        if (user && emailEhDono(user.email)) {
          callback(user);
        } else {
          callback(null);
        }
      });
    } catch {
      callback(null);
      return function () {};
    }
  }

  async function verificarRedirectLogin() {
    if (!modoFirebaseAtivo()) return { status: 'sem_firebase' };
    const { auth, authMod } = await carregarFirebase();
    const result = await authMod.getRedirectResult(auth);
    if (!result || !result.user) return { status: 'nenhum' };

    if (!emailEhDono(result.user.email)) {
      const emailRecusado = result.user.email || '';
      await authMod.signOut(auth);
      return { status: 'negado', email: emailRecusado };
    }
    return { status: 'ok', user: result.user };
  }

  async function entrarComGoogle() {
    const { auth, authMod } = await carregarFirebase();
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    let result;
    try {
      result = await authMod.signInWithPopup(auth, provider);
    } catch (err) {
      if (
        err &&
        (err.code === 'auth/popup-blocked' ||
          err.code === 'auth/operation-not-supported-in-this-environment')
      ) {
        await authMod.signInWithRedirect(auth, provider);
        return { status: 'redirect' };
      }
      throw err;
    }

    const user = result.user;
    if (!emailEhDono(user && user.email)) {
      const emailRecusado = (user && user.email) || '';
      await authMod.signOut(auth);
      return { status: 'negado', email: emailRecusado };
    }

    return { status: 'ok', user };
  }

  async function sair() {
    if (!modoFirebaseAtivo()) return;
    const { auth, authMod } = await carregarFirebase();
    await authMod.signOut(auth);
  }

  /* -----------------------------------------------------------------------
   *  UPLOAD E REMOÇÃO DE IMAGENS
   * ----------------------------------------------------------------------- */
  async function salvarArquivoImagem(arquivoComprimido, pasta) {
    if (!modoFirebaseAtivo()) {
      return {
        url: arquivoComprimido.dataUrl,
        storagePath: '',
      };
    }

    const { storage, stMod } = await carregarFirebase();
    const extensao = arquivoComprimido.mimeType === 'image/webp' ? 'webp' : 'jpg';
    const nome = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extensao}`;
    const path = `barbearia/${pasta || 'geral'}/${nome}`;
    const ref = stMod.ref(storage, path);

    await stMod.uploadBytes(ref, arquivoComprimido.blob, {
      contentType: arquivoComprimido.mimeType,
      cacheControl: 'public, max-age=31536000',
    });

    const url = await stMod.getDownloadURL(ref);
    return { url, storagePath: path };
  }

  async function removerArquivoImagem(storagePath) {
    if (!modoFirebaseAtivo() || !storagePath) return;
    try {
      const { storage, stMod } = await carregarFirebase();
      await stMod.deleteObject(stMod.ref(storage, storagePath));
    } catch (err) {
      console.warn('Aviso ao remover imagem antiga:', err);
    }
  }

  /* -----------------------------------------------------------------------
   *  OPERAÇÕES DE ESCRITA DO PAINEL
   * ----------------------------------------------------------------------- */
  async function salvarInfo(novaInfo) {
    if (!modoFirebaseAtivo()) {
      const estado = lerEstadoDemo();
      estado.info = { ...estado.info, ...novaInfo };
      salvarEstadoDemo(estado);
      return estado.info;
    }

    const { db, dbMod } = await carregarFirebase();
    const ref = dbMod.doc(db, COLECOES.configuracoes, COLECOES.docGeral);
    await dbMod.setDoc(ref, { ...novaInfo, atualizadoEm: Date.now() }, { merge: true });
    return novaInfo;
  }

  async function salvarHorarios(novosHorarios) {
    if (!modoFirebaseAtivo()) {
      const estado = lerEstadoDemo();
      estado.horarios = { ...novosHorarios };
      salvarEstadoDemo(estado);
      return estado.horarios;
    }

    const { db, dbMod } = await carregarFirebase();
    const ref = dbMod.doc(db, COLECOES.configuracoes, COLECOES.docHorarios);
    await dbMod.setDoc(ref, { ...novosHorarios, atualizadoEm: Date.now() }, { merge: true });
    return novosHorarios;
  }

  async function salvarServico(servico) {
    const id = servico.id || gerarIdSimples('corte');
    const payload = {
      nome: String(servico.nome || '').trim(),
      preco: Number(servico.preco) || 0,
      duracao: Number(servico.duracao) || 0,
      descricao: String(servico.descricao || '').trim(),
      fotoUrl: servico.fotoUrl || '',
      storagePath: servico.storagePath || '',
      blurSeed: servico.blurSeed || id,
      ordem: Number.isFinite(Number(servico.ordem)) ? Number(servico.ordem) : 99,
      destaque: Boolean(servico.destaque),
    };

    if (!modoFirebaseAtivo()) {
      const estado = lerEstadoDemo();
      const idx = estado.servicos.findIndex((s) => s.id === id);
      if (idx >= 0) {
        estado.servicos[idx] = { ...estado.servicos[idx], ...payload, id };
      } else {
        estado.servicos.push({ ...payload, id });
      }
      salvarEstadoDemo(estado);
      return { ...payload, id };
    }

    const { db, dbMod } = await carregarFirebase();
    await dbMod.setDoc(dbMod.doc(db, COLECOES.servicos, id), payload, { merge: true });
    return { ...payload, id };
  }

  async function apagarServico(servico) {
    if (!servico || !servico.id) return;
    if (!modoFirebaseAtivo()) {
      const estado = lerEstadoDemo();
      estado.servicos = estado.servicos.filter((s) => s.id !== servico.id);
      salvarEstadoDemo(estado);
      return;
    }

    const { db, dbMod } = await carregarFirebase();
    await dbMod.deleteDoc(dbMod.doc(db, COLECOES.servicos, servico.id));
    if (servico.storagePath) {
      await removerArquivoImagem(servico.storagePath);
    }
  }

  async function salvarItemGaleria(item) {
    const id = item.id || gerarIdSimples('gal');
    const payload = {
      legenda: String(item.legenda || '').trim(),
      fotoUrl: item.fotoUrl || '',
      storagePath: item.storagePath || '',
      blurSeed: item.blurSeed || id,
      formato: item.formato || 'square',
      ordem: Number.isFinite(Number(item.ordem)) ? Number(item.ordem) : Date.now(),
    };

    if (!modoFirebaseAtivo()) {
      const estado = lerEstadoDemo();
      estado.galeria = Array.isArray(estado.galeria) ? estado.galeria : [];
      const idx = estado.galeria.findIndex((g) => g.id === id);
      if (idx >= 0) {
        estado.galeria[idx] = { ...estado.galeria[idx], ...payload, id };
      } else {
        estado.galeria.push({ ...payload, id });
      }
      salvarEstadoDemo(estado);
      return { ...payload, id };
    }

    const { db, dbMod } = await carregarFirebase();
    await dbMod.setDoc(dbMod.doc(db, COLECOES.galeria, id), payload, { merge: true });
    return { ...payload, id };
  }

  async function apagarItemGaleria(item) {
    if (!item || !item.id) return;
    if (!modoFirebaseAtivo()) {
      const estado = lerEstadoDemo();
      estado.galeria = (estado.galeria || []).filter((g) => g.id !== item.id);
      salvarEstadoDemo(estado);
      return;
    }

    const { db, dbMod } = await carregarFirebase();
    await dbMod.deleteDoc(dbMod.doc(db, COLECOES.galeria, item.id));
    if (item.storagePath) {
      await removerArquivoImagem(item.storagePath);
    }
  }

  async function semearBancoInicial() {
    if (!modoFirebaseAtivo()) return;
    const inicial = criarEstadoDemoInicial();
    const { db, dbMod } = await carregarFirebase();

    await dbMod.setDoc(dbMod.doc(db, COLECOES.configuracoes, COLECOES.docGeral), inicial.info);
    await dbMod.setDoc(dbMod.doc(db, COLECOES.configuracoes, COLECOES.docHorarios), inicial.horarios);

    await Promise.all([
      ...inicial.servicos.map((s) =>
        dbMod.setDoc(dbMod.doc(db, COLECOES.servicos, s.id), s)
      ),
      ...inicial.galeria.map((g) =>
        dbMod.setDoc(dbMod.doc(db, COLECOES.galeria, g.id), g)
      ),
    ]);
  }

  B.dataService = {
    ehProtocoloWeb,
    modoFirebaseAtivo,
    emailEhDono,
    carregarDadosLocais,
    carregarTodosDados,
    resetarEstadoDemo,
    observarAutenticacao,
    verificarRedirectLogin,
    entrarComGoogle,
    sair,
    salvarArquivoImagem,
    removerArquivoImagem,
    salvarInfo,
    salvarHorarios,
    salvarServico,
    apagarServico,
    salvarItemGaleria,
    apagarItemGaleria,
    semearBancoInicial,
  };
})(window.Barbearia);

/**
 * Controlador da página pública da barbearia.
 *
 * Estratégia anti-travamento:
 * 1. Renderiza TODAS as seções instantaneamente com os dados de exemplo locais.
 * 2. Somente se o Firebase estiver configurado (e via http/https), busca os dados
 *    em segundo plano com timeout curto e atualiza a página se responder.
 * 3. Se o Firebase falhar, demorar ou estiver aberto via file://, o site continua
 *    completo e funcional sem nunca ficar carregando.
 */

(function (B) {
  const { NOME_DA_BARBEARIA } = B.config;
  const {
    carregarDadosLocais,
    carregarTodosDados,
    modoFirebaseAtivo,
    observarAutenticacao,
  } = B.dataService;
  const { renderBlurImage, hidratarBlurImages } = B.blurImage;
  const ICONS = B.ICONS;
  const { abrirLightbox } = B.lightbox;
  const { calcularStatusHorario } = B.hours;
  const {
    escapeHtml,
    formatarDataBR,
    formatarDuracao,
    formatarPreco,
    formatarTelefone,
    montarEmbedMapa,
    montarLinkWhatsApp,
    urlSegura,
  } = B.format;

  let estadoAtual = null;
  let intervaloStatus = null;

  /* -----------------------------------------------------------------------
   *  ÍCONES ESTÁTICOS E INTERAÇÕES DO CABEÇALHO
   * ----------------------------------------------------------------------- */
  function hidratarIconesEstaticos() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const key = el.getAttribute('data-icon');
      if (ICONS[key]) {
        el.innerHTML = ICONS[key]();
      }
    });
  }

  function inicializarHeader() {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('navToggle');
    const closeBtn = document.getElementById('navClose');
    const drawer = document.getElementById('mobileDrawer');

    const atualizarScroll = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
    };
    atualizarScroll();
    window.addEventListener('scroll', atualizarScroll, { passive: true });

    const setDrawer = (aberto, restaurarFoco = true) => {
      if (!drawer || !toggle) return;
      drawer.classList.toggle('is-open', aberto);
      drawer.setAttribute('aria-hidden', String(!aberto));
      toggle.setAttribute('aria-expanded', String(aberto));
      document.body.classList.toggle('no-scroll', aberto);
      if (aberto) {
        if (closeBtn) closeBtn.focus();
      } else if (restaurarFoco) {
        toggle.focus();
      }
    };

    if (toggle) toggle.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false, true));

    if (drawer) {
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawer(false, false));
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false, true);
      }
    });
  }

  /* -----------------------------------------------------------------------
   *  ANIMAÇÃO SUAVE AO ROLAR (COM GARANTIA DE VISIBILIDADE)
   * ----------------------------------------------------------------------- */
  let revealObserver = null;

  function revelarVisiveis(escopo) {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    (escopo || document).querySelectorAll('[data-reveal]').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 40 && rect.bottom > -40) {
        el.classList.add('is-revealed');
      }
    });
  }

  function observarReveals(escopo) {
    const root = escopo || document;
    const els = root.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
      );
    }

    els.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        revealObserver.observe(el);
      }
    });

    revelarVisiveis(root);
  }

  /* -----------------------------------------------------------------------
   *  RENDERIZAÇÃO DAS SEÇÕES
   * ----------------------------------------------------------------------- */
  function aplicarNomeEMeta(info) {
    const nome = ((info && info.nome) || NOME_DA_BARBEARIA).trim();
    document.title = `${nome} — Corte, Barba e Tradição`;

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', nome);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && info && info.heroSubtitulo) {
      metaDesc.setAttribute('content', info.heroSubtitulo);
    }

    document.querySelectorAll('[data-brand-name]').forEach((el) => {
      el.textContent = nome;
    });

    const wppUrl = montarLinkWhatsApp(info && info.whatsapp, info && info.whatsappMensagem);
    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      el.setAttribute('href', wppUrl);
    });

    const addressLine = [info && info.endereco, info && info.cidadeEstado].filter(Boolean).join(' · ');
    document.querySelectorAll('[data-brand-address]').forEach((el) => {
      el.textContent = addressLine;
    });

    const footerYear = document.getElementById('footerYear');
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());

    const footerTagline = document.getElementById('footerTagline');
    if (footerTagline) {
      footerTagline.textContent = (info && info.slogan) || 'Tradição no corte, precisão na navalha.';
    }

    const footerAddress = document.getElementById('footerAddress');
    if (footerAddress) footerAddress.textContent = (info && info.endereco) || '';
  }

  function renderHero(info) {
    const heroMedia = document.getElementById('heroMedia');
    if (heroMedia) {
      heroMedia.innerHTML = renderBlurImage({
        src: info && info.heroFotoUrl,
        alt: (info && (info.heroFotoAlt || info.nome)) || NOME_DA_BARBEARIA,
        seed: 'hero',
        loading: 'eager',
        animate: true,
      });
      hidratarBlurImages(heroMedia);
    }

    const titleEl = document.getElementById('heroTitle');
    if (titleEl) {
      titleEl.textContent = (info && info.heroTitulo) || 'Corte de respeito, sem pressa e sem erro.';
    }

    const subEl = document.getElementById('heroSubtitle');
    if (subEl) subEl.textContent = (info && info.heroSubtitulo) || '';

    const sloganEl = document.getElementById('heroSlogan');
    if (sloganEl) sloganEl.textContent = (info && info.slogan) || 'Tradição no corte, precisão na navalha.';

    const foundedEl = document.getElementById('heroFoundedLabel');
    if (foundedEl) {
      foundedEl.textContent = info && info.anoFundacao ? `Desde ${info.anoFundacao}` : 'Barbearia clássica';
    }
  }

  function renderServicos(servicos, info) {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    if (!servicos || servicos.length === 0) {
      grid.innerHTML = '<p class="section-lead">Em breve nossa lista de serviços estará disponível.</p>';
      return;
    }

    const nomeBarbearia = (info && info.nome) || NOME_DA_BARBEARIA;

    grid.innerHTML = servicos
      .map((servico, idx) => {
        const duracaoTexto = formatarDuracao(servico.duracao);
        const msgWpp = `Olá! Vim pelo site da ${nomeBarbearia} e queria saber mais sobre o serviço: ${servico.nome}.`;
        const linkWpp = montarLinkWhatsApp(info && info.whatsapp, msgWpp);
        const badge = servico.destaque ? '<span class="service-card__badge">Mais pedido</span>' : '';

        return `
          <article class="service-card" data-reveal style="--reveal-delay: ${(idx % 6) * 55}ms">
            <div class="service-card__media">
              ${renderBlurImage({
                src: servico.fotoUrl,
                alt: servico.nome,
                seed: servico.blurSeed || servico.id,
                overlay: badge,
              })}
            </div>
            <div class="service-card__body">
              <div class="service-card__top">
                <h3 class="service-card__name">${escapeHtml(servico.nome)}</h3>
                <span class="service-card__price">${escapeHtml(formatarPreco(servico.preco))}</span>
              </div>
              <p class="service-card__desc">${escapeHtml(servico.descricao)}</p>
              <div class="service-card__footer">
                <span class="service-card__duration">
                  ${duracaoTexto ? `${ICONS.clock('icon')}<span>${escapeHtml(duracaoTexto)}</span>` : ''}
                </span>
                <a
                  class="service-card__cta"
                  href="${escapeHtml(linkWpp)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perguntar sobre ${escapeHtml(servico.nome)} no WhatsApp"
                >
                  <span>Chamar</span>
                  ${ICONS.arrowUpRight('icon')}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    hidratarBlurImages(grid);
    observarReveals(grid);
  }

  function atualizarStatusHorarioUI(horarios) {
    const status = calcularStatusHorario(horarios);

    const heroDot = document.getElementById('heroStatusDot');
    const heroText = document.getElementById('heroStatusText');
    if (heroDot && heroText) {
      heroDot.classList.toggle('status-dot--closed', !status.aberto);
      heroText.textContent = status.aberto ? `${status.rotulo} · ${status.detalhe}` : status.rotulo;
    }

    const card = document.getElementById('hoursStatusCard');
    const dot = document.getElementById('hoursStatusDot');
    const label = document.getElementById('hoursStatusLabel');
    const detail = document.getElementById('hoursStatusDetail');
    if (card && dot && label && detail) {
      card.classList.toggle('is-open', status.aberto);
      card.classList.toggle('is-closed', !status.aberto);
      dot.classList.toggle('status-dot--closed', !status.aberto);
      label.textContent = status.rotulo;
      detail.textContent = status.detalhe;
    }

    return status;
  }

  function renderHorarios(horarios) {
    const list = document.getElementById('hoursList');
    const note = document.getElementById('hoursNote');
    const holidaysStrip = document.getElementById('holidaysStrip');
    const holidaysItems = document.getElementById('holidaysItems');

    const status = atualizarStatusHorarioUI(horarios);

    if (note) {
      note.textContent = (horarios && horarios.observacao) || '';
    }

    if (list) {
      const dias = Array.isArray(horarios && horarios.dias) ? horarios.dias : [];
      list.innerHTML = dias
        .map((d) => {
          const ehHoje = d.dia === status.diaAtualKey;
          const fechado = !d.aberto;
          const classes = ['hours-row', ehHoje ? 'is-today' : '', fechado ? 'is-closed' : '']
            .filter(Boolean)
            .join(' ');
          const horarioTexto = fechado ? 'Fechado' : `${d.abre} às ${d.fecha}`;

          return `
            <li class="${classes}">
              <span class="hours-row__day">
                <span>${escapeHtml(d.label)}</span>
                ${ehHoje ? '<span class="hours-row__today-tag">Hoje</span>' : ''}
              </span>
              <span class="hours-row__time">${escapeHtml(horarioTexto)}</span>
            </li>
          `;
        })
        .join('');
    }

    if (holidaysStrip && holidaysItems) {
      const hojeIso = B.hours.obterAgoraNoFuso().isoData;
      const proximos = ((horarios && horarios.feriados) || [])
        .filter((f) => f.data && f.data >= hojeIso)
        .sort((a, b) => a.data.localeCompare(b.data))
        .slice(0, 6);

      if (proximos.length > 0) {
        holidaysStrip.hidden = false;
        holidaysItems.innerHTML = proximos
          .map(
            (f) =>
              `<span class="holiday-chip">${escapeHtml(formatarDataBR(f.data))}${
                f.motivo ? ` · ${escapeHtml(f.motivo)}` : ''
              }</span>`
          )
          .join('');
      } else {
        holidaysStrip.hidden = true;
      }
    }

    if (intervaloStatus) clearInterval(intervaloStatus);
    intervaloStatus = setInterval(() => atualizarStatusHorarioUI(horarios), 60 * 1000);
  }

  function renderGaleria(galeria) {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    if (!galeria || galeria.length === 0) {
      grid.innerHTML = '<p class="section-lead">Em breve novas fotos da barbearia.</p>';
      return;
    }

    grid.innerHTML = galeria
      .map((item, idx) => {
        const mod =
          item.formato === 'tall'
            ? 'gallery-item--tall'
            : item.formato === 'wide'
            ? 'gallery-item--wide'
            : '';

        return `
          <button
            type="button"
            class="gallery-item ${mod}"
            data-gallery-index="${idx}"
            data-reveal
            style="--reveal-delay: ${(idx % 6) * 50}ms"
            aria-label="Ampliar foto: ${escapeHtml(item.legenda || `Foto ${idx + 1}`)}"
          >
            ${renderBlurImage({
              src: item.fotoUrl,
              alt: item.legenda || `Trabalho da barbearia ${idx + 1}`,
              seed: item.blurSeed || item.id,
            })}
            <span class="gallery-item__zoom" aria-hidden="true">${ICONS.expand('icon')}</span>
            <span class="gallery-item__overlay">
              <span class="gallery-item__caption">${escapeHtml(item.legenda || '')}</span>
            </span>
          </button>
        `;
      })
      .join('');

    hidratarBlurImages(grid);
    observarReveals(grid);

    grid.querySelectorAll('[data-gallery-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-gallery-index'));
        abrirLightbox(galeria, idx);
      });
    });
  }

  function renderSobre(info) {
    const media = document.getElementById('aboutMedia');
    if (media) {
      media.innerHTML = renderBlurImage({
        src: info && info.sobreFotoUrl,
        alt: (info && info.sobreFotoAlt) || `Interior da ${(info && info.nome) || NOME_DA_BARBEARIA}`,
        seed: 'sobre',
      });
      hidratarBlurImages(media);
    }

    const titleEl = document.getElementById('aboutTitle');
    if (titleEl) {
      titleEl.textContent =
        (info && info.sobreTitulo) || 'Um lugar feito para quem valoriza o bom corte.';
    }

    const textEl = document.getElementById('aboutText');
    if (textEl) textEl.textContent = (info && info.sobreTexto) || '';

    const yearEl = document.getElementById('aboutYear');
    if (yearEl) yearEl.textContent = (info && info.anoFundacao) || '2018';
  }

  function renderContato(info) {
    const addrEl = document.getElementById('contactAddress');
    if (addrEl) addrEl.textContent = (info && info.endereco) || '';

    const cityEl = document.getElementById('contactCity');
    if (cityEl) cityEl.textContent = (info && info.cidadeEstado) || '';

    const refEl = document.getElementById('contactReference');
    if (refEl) refEl.textContent = (info && info.referencia) || '';

    const phoneEl = document.getElementById('contactPhone');
    if (phoneEl) {
      phoneEl.textContent = formatarTelefone(info && info.whatsapp) || 'Consulte pelo botão abaixo';
    }

    const socialRow = document.getElementById('socialRow');
    if (socialRow) {
      const redes = [
        { url: urlSegura(info && info.instagram), label: 'Instagram', icon: ICONS.instagram('icon') },
        { url: urlSegura(info && info.facebook), label: 'Facebook', icon: ICONS.facebook('icon') },
        { url: urlSegura(info && info.tiktok), label: 'TikTok', icon: ICONS.music('icon') },
      ].filter((r) => r.url);

      socialRow.innerHTML = redes
        .map(
          (r) => `
            <a class="social-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
              ${r.icon}
              <span>${escapeHtml(r.label)}</span>
            </a>
          `
        )
        .join('');
    }

    const mapFrame = document.getElementById('mapFrame');
    if (mapFrame) {
      const embedUrl = montarEmbedMapa(info);
      if (embedUrl) {
        mapFrame.innerHTML = `
          <iframe
            src="${escapeHtml(embedUrl)}"
            title="Mapa de localização de ${escapeHtml((info && info.nome) || NOME_DA_BARBEARIA)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        `;
      } else {
        mapFrame.innerHTML = `<div class="map-frame__placeholder">${ICONS.mapPin('icon')}<span>Endereço indisponível no mapa.</span></div>`;
      }
    }
  }

  function renderizarTudo(dados) {
    estadoAtual = dados;
    aplicarNomeEMeta(dados.info);
    renderHero(dados.info);
    renderServicos(dados.servicos, dados.info);
    renderHorarios(dados.horarios);
    renderGaleria(dados.galeria);
    renderSobre(dados.info);
    renderContato(dados.info);
  }

  /* -----------------------------------------------------------------------
   *  BOTÕES DISCRETOS DE EDIÇÃO (SOMENTE QUANDO O DONO ESTIVER LOGADO)
   * ----------------------------------------------------------------------- */
  function renderControlesDono(logado) {
    document.querySelectorAll('.owner-edit-chip, .owner-floating-bar').forEach((el) => el.remove());
    if (!logado) return;

    const alvos = [
      { seletor: '[data-section="hero"]', href: './admin.html#info', label: 'Editar capa' },
      { seletor: '[data-section="servicos"]', href: './admin.html#servicos', label: 'Editar serviços' },
      { seletor: '[data-section="horarios"]', href: './admin.html#horarios', label: 'Editar horários' },
      { seletor: '[data-section="galeria"]', href: './admin.html#fotos', label: 'Editar galeria' },
      { seletor: '[data-section="sobre"]', href: './admin.html#info', label: 'Editar sobre' },
      { seletor: '[data-section="contato"]', href: './admin.html#info', label: 'Editar contato' },
    ];

    for (const alvo of alvos) {
      const secao = document.querySelector(alvo.seletor);
      if (!secao) continue;
      const chip = document.createElement('a');
      chip.className = 'owner-edit-chip';
      chip.href = alvo.href;
      chip.innerHTML = `${ICONS.edit('icon')}<span>${alvo.label}</span>`;
      secao.appendChild(chip);
    }

    const bar = document.createElement('a');
    bar.className = 'owner-floating-bar';
    bar.href = './admin.html';
    bar.innerHTML = `${ICONS.edit('icon')}<span>Abrir painel</span>`;
    document.body.appendChild(bar);
  }

  /* -----------------------------------------------------------------------
   *  INICIALIZAÇÃO (RENDER IMEDIATO + SINCRONIZAÇÃO OPCIONAL FIREBASE)
   * ----------------------------------------------------------------------- */
  async function iniciar() {
    document.documentElement.classList.add('js-reveal');
    hidratarIconesEstaticos();
    inicializarHeader();

    // 1. Pinta TODAS as seções imediatamente com os dados de exemplo (0ms)
    const dadosIniciais = carregarDadosLocais();
    renderizarTudo(dadosIniciais);
    observarReveals(document);

    // Segurança extra: garante que nada fique oculto ao rolar rapidamente
    window.addEventListener('scroll', () => revelarVisiveis(document), { passive: true });
    setTimeout(() => revelarVisiveis(document), 900);

    // 2. Se Firebase estiver configurado e via HTTP/HTTPS, atualiza em segundo plano
    if (modoFirebaseAtivo()) {
      try {
        const dadosRemotos = await carregarTodosDados();
        if (dadosRemotos && dadosRemotos.origem === 'firebase') {
          renderizarTudo(dadosRemotos);
          observarReveals(document);
        }
      } catch {
        // Mantém silenciosamente os dados de exemplo já exibidos
      }

      observarAutenticacao((user) => {
        renderControlesDono(Boolean(user));
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})(window.Barbearia);
