/* =========================================================================
 *  BARBEARIA — SCRIPT DO PAINEL DO DONO (PRONTO PARA GITHUB PAGES)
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
 * Compressão e redimensionamento de imagens no navegador (client-side)
 * antes de enviar para o Firebase Storage (ou salvar no modo demo).
 */

(function (B) {
  function carregarImagem(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Não foi possível ler esta imagem. Tente JPG, PNG ou WebP.'));
      };
      img.src = url;
    });
  }

  function suportaWebP() {
    try {
      const canvas = document.createElement('canvas');
      return canvas.toDataURL('image/webp').startsWith('data:image/webp');
    } catch {
      return false;
    }
  }

  async function comprimirImagem(file, opcoes) {
    const opts = opcoes || {};
    const maxDimension = opts.maxDimension || 1280;
    const quality = opts.quality || 0.8;

    if (!file || !file.type.startsWith('image/')) {
      throw new Error('Selecione um arquivo de imagem válido (JPG, PNG ou WebP).');
    }

    const img = await carregarImagem(file);
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;

    if (width > maxDimension || height > maxDimension) {
      if (width >= height) {
        height = Math.round((height * maxDimension) / width);
        width = maxDimension;
      } else {
        width = Math.round((width * maxDimension) / height);
        height = maxDimension;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);

    const mimeType = suportaWebP() ? 'image/webp' : 'image/jpeg';

    const blob = await new Promise((resolve) => {
      canvas.toBlob((result) => resolve(result), mimeType, quality);
    });

    if (!blob) {
      throw new Error('Falha ao comprimir a imagem. Tente novamente.');
    }

    const dataUrl = canvas.toDataURL(mimeType, quality);

    return {
      blob,
      dataUrl,
      width,
      height,
      originalSize: file.size,
      compressedSize: blob.size,
      mimeType,
    };
  }

  B.imageCompress = { comprimirImagem };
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
 * Notificações discretas (toasts) acessíveis com aria-live.
 */

(function (B) {
  let containerEl = null;

  function garantirContainer() {
    if (containerEl) return containerEl;
    containerEl = document.createElement('div');
    containerEl.className = 'toast-stack';
    containerEl.setAttribute('aria-live', 'polite');
    containerEl.setAttribute('aria-atomic', 'true');
    document.body.appendChild(containerEl);
    return containerEl;
  }

  function mostrarToast(mensagem, tipo, duracao) {
    const t = tipo || 'info';
    const d = duracao || 3600;
    const stack = garantirContainer();
    const toast = document.createElement('div');
    toast.className = `toast toast--${t}`;
    toast.textContent = mensagem;
    stack.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('is-visible'));

    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 260);
    }, d);
  }

  B.toast = { mostrarToast };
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
 * Controlador do painel do dono (/admin).
 * Interface simples e clara para gerenciar serviços, fotos, horários e informações.
 */

(function (B) {
  const { NOME_DA_BARBEARIA } = B.config;
  const {
    apagarItemGaleria,
    apagarServico,
    carregarTodosDados,
    entrarComGoogle,
    modoFirebaseAtivo,
    observarAutenticacao,
    removerArquivoImagem,
    resetarEstadoDemo,
    sair,
    salvarArquivoImagem,
    salvarHorarios,
    salvarInfo,
    salvarItemGaleria,
    salvarServico,
    semearBancoInicial,
    verificarRedirectLogin,
  } = B.dataService;
  const { renderBlurImage, hidratarBlurImages } = B.blurImage;
  const ICONS = B.ICONS;
  const { mostrarToast } = B.toast;
  const { comprimirImagem } = B.imageCompress;
  const {
    escapeHtml,
    formatarBytes,
    formatarDataBR,
    formatarDuracao,
    formatarPreco,
    formatarTelefone,
    gerarIdSimples,
  } = B.format;

  let dados = null;
  let emModoDemo = false;

  let servicoEditando = null;
  let servicoFotoPendente = null;
  let servicoRemoverFoto = false;
  let galeriaFotoPendente = null;

  function hidratarIcones() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const k = el.getAttribute('data-icon');
      if (ICONS[k]) el.innerHTML = ICONS[k]();
    });
  }

  function mostrarErroAuth(mensagem) {
    const box = document.getElementById('authError');
    if (!box) return;
    if (!mensagem) {
      box.hidden = true;
      box.textContent = '';
    } else {
      box.hidden = false;
      box.textContent = mensagem;
    }
  }

  function trocarAba(tabId) {
    const validas = ['servicos', 'fotos', 'horarios', 'info'];
    const ativa = validas.includes(tabId) ? tabId : 'servicos';

    document.querySelectorAll('.admin-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === ativa);
    });
    validas.forEach((id) => {
      const panel = document.getElementById(`panel-${id}`);
      if (panel) panel.hidden = id !== ativa;
    });

    if (window.location.hash !== `#${ativa}`) {
      try {
        history.replaceState(null, '', `#${ativa}`);
      } catch {
        // Ignora restrição de history em file://
      }
    }
  }

  function abrirModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
  }

  function fecharModais() {
    document.querySelectorAll('.modal').forEach((m) => {
      m.hidden = true;
    });
    document.body.classList.remove('no-scroll');
  }

  async function recarregarERenderizar() {
    dados = await carregarTodosDados();

    const nome = (dados.info && dados.info.nome) || NOME_DA_BARBEARIA;
    document.title = `Painel — ${nome}`;
    document.getElementById('adminBrandName').textContent = nome;

    const seedBanner = document.getElementById('seedBanner');
    if (seedBanner) {
      seedBanner.hidden = !(modoFirebaseAtivo() && dados.bancoVazio);
    }

    renderListaServicos();
    renderAbaFotos();
    renderAbaHorarios();
    preencherFormularioInfo();
  }

  function renderListaServicos() {
    const container = document.getElementById('adminServiceRows');
    if (!container) return;

    if (!dados.servicos || dados.servicos.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Nenhum serviço cadastrado ainda. Clique em <strong>"Adicionar corte"</strong> acima para começar.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = dados.servicos
      .map(
        (s) => `
        <article class="service-row">
          <div class="service-row__thumb">
            ${renderBlurImage({ src: s.fotoUrl, alt: s.nome, seed: s.blurSeed || s.id })}
          </div>
          <div class="service-row__info">
            <h3 class="service-row__name">${escapeHtml(s.nome)}</h3>
            <p class="service-row__meta">
              ${escapeHtml(formatarPreco(s.preco))}${s.duracao ? ` · ${escapeHtml(formatarDuracao(s.duracao))}` : ''}
              ${s.destaque ? ' · Mais pedido' : ''}
            </p>
            <p class="service-row__desc">${escapeHtml(s.descricao || 'Sem descrição')}</p>
          </div>
          <div class="service-row__actions">
            <button type="button" class="btn btn--outline btn--sm" data-edit-service="${escapeHtml(s.id)}">
              ${ICONS.edit('icon')}<span>Editar</span>
            </button>
            <button type="button" class="btn btn--danger btn--sm" data-delete-service="${escapeHtml(s.id)}">
              ${ICONS.trash('icon')}<span>Apagar</span>
            </button>
          </div>
        </article>
      `
      )
      .join('');

    hidratarBlurImages(container);

    container.querySelectorAll('[data-edit-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-service');
        const s = dados.servicos.find((item) => item.id === id);
        if (s) abrirModalServico(s);
      });
    });

    container.querySelectorAll('[data-delete-service]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-delete-service');
        const s = dados.servicos.find((item) => item.id === id);
        if (!s) return;
        if (!confirm(`Tem certeza que deseja apagar "${s.nome}"?`)) return;

        try {
          await apagarServico(s);
          mostrarToast(`"${s.nome}" foi apagado.`, 'success');
          await recarregarERenderizar();
        } catch (err) {
          mostrarToast((err && err.message) || 'Erro ao apagar serviço.', 'error');
        }
      });
    });
  }

  function abrirModalServico(servico) {
    servicoEditando = servico || null;
    servicoFotoPendente = null;
    servicoRemoverFoto = false;

    document.getElementById('serviceModalTitle').textContent = servico
      ? 'Editar serviço'
      : 'Adicionar corte';
    document.getElementById('srvNome').value = (servico && servico.nome) || '';
    document.getElementById('srvPreco').value = servico ? servico.preco : '';
    document.getElementById('srvDuracao').value = servico && servico.duracao ? servico.duracao : 40;
    document.getElementById('srvDescricao').value = (servico && servico.descricao) || '';
    document.getElementById('srvDestaque').checked = Boolean(servico && servico.destaque);
    document.getElementById('srvPhotoInput').value = '';

    const infoComp = document.getElementById('srvCompressInfo');
    infoComp.hidden = true;

    const preview = document.getElementById('srvPhotoPreview');
    preview.innerHTML = renderBlurImage({
      src: (servico && servico.fotoUrl) || '',
      alt: (servico && servico.nome) || 'Prévia do corte',
      seed: (servico && (servico.blurSeed || servico.id)) || 'corte',
    });
    hidratarBlurImages(preview);

    document.getElementById('srvRemovePhoto').hidden = !(servico && servico.fotoUrl);
    abrirModal('serviceModal');
    document.getElementById('srvNome').focus();
  }

  function renderAbaFotos() {
    const aboutPreview = document.getElementById('previewAboutPhoto');
    if (aboutPreview) {
      aboutPreview.innerHTML = renderBlurImage({
        src: (dados.info && dados.info.sobreFotoUrl) || '',
        alt: 'Foto sobre a barbearia',
        seed: 'sobre',
      });
      hidratarBlurImages(aboutPreview);
    }
    document.getElementById('btnRemoveAboutPhoto').hidden = !(dados.info && dados.info.sobreFotoUrl);

    const heroPreview = document.getElementById('previewHeroPhoto');
    if (heroPreview) {
      heroPreview.innerHTML = renderBlurImage({
        src: (dados.info && dados.info.heroFotoUrl) || '',
        alt: 'Foto de capa',
        seed: 'hero',
      });
      hidratarBlurImages(heroPreview);
    }
    document.getElementById('btnRemoveHeroPhoto').hidden = !(dados.info && dados.info.heroFotoUrl);

    const galGrid = document.getElementById('adminGalleryGrid');
    if (!galGrid) return;

    if (!dados.galeria || dados.galeria.length === 0) {
      galGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p>Nenhuma foto na galeria ainda.</p>
        </div>
      `;
      return;
    }

    galGrid.innerHTML = dados.galeria
      .map(
        (item) => `
        <article class="admin-gallery-card">
          <div class="admin-gallery-card__img">
            ${renderBlurImage({
              src: item.fotoUrl,
              alt: item.legenda || 'Foto da galeria',
              seed: item.blurSeed || item.id,
            })}
          </div>
          <div class="admin-gallery-card__body">
            <p class="admin-gallery-card__caption">${escapeHtml(item.legenda || 'Sem legenda')}</p>
            <button type="button" class="btn btn--danger btn--sm" data-delete-gal="${escapeHtml(item.id)}">
              ${ICONS.trash('icon')}<span>Remover</span>
            </button>
          </div>
        </article>
      `
      )
      .join('');

    hidratarBlurImages(galGrid);

    galGrid.querySelectorAll('[data-delete-gal]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-delete-gal');
        const item = dados.galeria.find((g) => g.id === id);
        if (!item) return;
        if (!confirm('Remover esta foto da galeria?')) return;

        try {
          await apagarItemGaleria(item);
          mostrarToast('Foto removida da galeria.', 'success');
          await recarregarERenderizar();
        } catch (err) {
          mostrarToast((err && err.message) || 'Erro ao remover foto.', 'error');
        }
      });
    });
  }

  function abrirModalGaleria() {
    galeriaFotoPendente = null;
    document.getElementById('galLegenda').value = '';
    document.getElementById('galFormato').value = 'square';
    document.getElementById('galPhotoInput').value = '';
    document.getElementById('galCompressInfo').hidden = true;

    const preview = document.getElementById('galPhotoPreview');
    preview.innerHTML = renderBlurImage({ src: '', alt: 'Prévia', seed: gerarIdSimples('gal') });
    abrirModal('galleryModal');
  }

  function renderAbaHorarios() {
    const list = document.getElementById('hoursEditorList');
    const note = document.getElementById('inputHoursNote');
    const holidayList = document.getElementById('holidayList');

    if (note) note.value = (dados.horarios && dados.horarios.observacao) || '';

    const dias = (dados.horarios && dados.horarios.dias) || [];
    if (list) {
      list.innerHTML = dias
        .map(
          (d, idx) => `
          <div class="hours-editor-row" data-day-idx="${idx}">
            <span class="hours-editor-row__label">${escapeHtml(d.label)}</span>
            <button
              type="button"
              class="switch-btn ${d.aberto ? 'is-open' : ''}"
              data-toggle-day="${idx}"
              aria-pressed="${d.aberto}"
            >
              ${d.aberto ? 'Aberto' : 'Fechado'}
            </button>
            <div class="hours-editor-row__times" ${d.aberto ? '' : 'hidden'}>
              <input type="time" class="input" style="width: 126px; min-height: 42px;" data-abre-idx="${idx}" value="${escapeHtml(d.abre || '09:00')}" aria-label="Abre ${escapeHtml(d.label)}" />
              <span>até</span>
              <input type="time" class="input" style="width: 126px; min-height: 42px;" data-fecha-idx="${idx}" value="${escapeHtml(d.fecha || '19:00')}" aria-label="Fecha ${escapeHtml(d.label)}" />
            </div>
          </div>
        `
        )
        .join('');

      list.querySelectorAll('[data-toggle-day]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-toggle-day'));
          const row = list.querySelector(`[data-day-idx="${idx}"]`);
          const novoEstado = !dados.horarios.dias[idx].aberto;
          dados.horarios.dias[idx].aberto = novoEstado;
          btn.classList.toggle('is-open', novoEstado);
          btn.setAttribute('aria-pressed', String(novoEstado));
          btn.textContent = novoEstado ? 'Aberto' : 'Fechado';
          const times = row.querySelector('.hours-editor-row__times');
          if (times) times.hidden = !novoEstado;
        });
      });

      list.querySelectorAll('[data-abre-idx]').forEach((inp) => {
        inp.addEventListener('change', () => {
          dados.horarios.dias[Number(inp.dataset.abreIdx)].abre = inp.value;
        });
      });

      list.querySelectorAll('[data-fecha-idx]').forEach((inp) => {
        inp.addEventListener('change', () => {
          dados.horarios.dias[Number(inp.dataset.fechaIdx)].fecha = inp.value;
        });
      });
    }

    if (holidayList) {
      const feriados = ((dados.horarios && dados.horarios.feriados) || []).sort((a, b) =>
        a.data.localeCompare(b.data)
      );
      if (feriados.length === 0) {
        holidayList.innerHTML =
          '<p style="font-size:0.9rem; color: var(--cream-muted); margin-top: 0.5rem;">Nenhum feriado ou dia fechado cadastrado.</p>';
      } else {
        holidayList.innerHTML = feriados
          .map(
            (f) => `
            <div class="holiday-row">
              <div>
                <strong>${escapeHtml(formatarDataBR(f.data))}</strong>
                <span>${escapeHtml(f.motivo || 'Fechado')}</span>
              </div>
              <button type="button" class="btn btn--danger btn--sm" data-del-holiday="${escapeHtml(f.id)}">
                ${ICONS.trash('icon')}<span>Remover</span>
              </button>
            </div>
          `
          )
          .join('');

        holidayList.querySelectorAll('[data-del-holiday]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-del-holiday');
            dados.horarios.feriados = (dados.horarios.feriados || []).filter((f) => f.id !== id);
            try {
              await salvarHorarios(dados.horarios);
              mostrarToast('Data removida.', 'success');
              renderAbaHorarios();
            } catch (err) {
              mostrarToast((err && err.message) || 'Erro ao remover data.', 'error');
            }
          });
        });
      }
    }
  }

  function preencherFormularioInfo() {
    const i = dados.info || {};
    document.getElementById('infoNome').value = i.nome || NOME_DA_BARBEARIA;
    document.getElementById('infoAno').value = i.anoFundacao || '';
    document.getElementById('infoSlogan').value = i.slogan || '';
    document.getElementById('infoHeroTitulo').value = i.heroTitulo || '';
    document.getElementById('infoHeroSubtitulo').value = i.heroSubtitulo || '';
    document.getElementById('infoSobreTitulo').value = i.sobreTitulo || '';
    document.getElementById('infoSobreTexto').value = i.sobreTexto || '';
    document.getElementById('infoEndereco').value = i.endereco || '';
    document.getElementById('infoCidade').value = i.cidadeEstado || '';
    document.getElementById('infoReferencia').value = i.referencia || '';
    document.getElementById('infoMapaQuery').value = i.mapaQuery || '';
    document.getElementById('infoWhatsapp').value = i.whatsapp || '';
    document.getElementById('infoWppMsg').value = i.whatsappMensagem || '';
    document.getElementById('infoInstagram').value = i.instagram || '';
    document.getElementById('infoFacebook').value = i.facebook || '';
    document.getElementById('infoTiktok').value = i.tiktok || '';

    atualizarPreviewWpp();
  }

  function atualizarPreviewWpp() {
    const val = document.getElementById('infoWhatsapp').value;
    const el = document.getElementById('infoWhatsappPreview');
    const fmt = formatarTelefone(val);
    el.textContent = fmt ? `Exibido no site como: ${fmt}` : 'Ex: 55 + DDD + número';
  }

  function vincularEventos() {
    document.querySelectorAll('.admin-tab').forEach((btn) => {
      btn.addEventListener('click', () => trocarAba(btn.dataset.tab));
    });

    document.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', fecharModais);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') fecharModais();
    });

    const btnGoogle = document.getElementById('btnGoogleLogin');
    if (btnGoogle) {
      btnGoogle.addEventListener('click', async () => {
        mostrarErroAuth('');
        try {
          const res = await entrarComGoogle();
          if (res.status === 'negado') {
            mostrarErroAuth(
              `Acesso negado. A conta "${res.email}" não tem permissão para editar este site.`
            );
          } else if (res.status === 'ok') {
            abrirPainel(res.user.email, false);
          }
        } catch (err) {
          if (err && err.code === 'auth/popup-closed-by-user') return;
          mostrarErroAuth(
            (err && err.message) || 'Não foi possível entrar com o Google. Tente novamente.'
          );
        }
      });
    }

    const btnDemo = document.getElementById('btnEnterDemo');
    if (btnDemo) {
      btnDemo.addEventListener('click', () => {
        if (modoFirebaseAtivo()) return;
        abrirPainel('Modo demonstração (sem banco)', true);
      });
    }

    const btnResetDemo = document.getElementById('btnResetDemo');
    if (btnResetDemo) {
      btnResetDemo.addEventListener('click', async () => {
        if (!confirm('Restaurar todos os textos, serviços e horários de exemplo?')) return;
        resetarEstadoDemo();
        await recarregarERenderizar();
        mostrarToast('Dados de exemplo restaurados.', 'success');
      });
    }

    const btnSeedDb = document.getElementById('btnSeedDb');
    if (btnSeedDb) {
      btnSeedDb.addEventListener('click', async () => {
        try {
          await semearBancoInicial();
          mostrarToast('Dados iniciais gravados no Firebase!', 'success');
          await recarregarERenderizar();
        } catch (err) {
          mostrarToast((err && err.message) || 'Erro ao criar dados iniciais.', 'error');
        }
      });
    }

    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
      btnLogout.addEventListener('click', async () => {
        if (emModoDemo) {
          emModoDemo = false;
          document.getElementById('adminShell').hidden = true;
          document.getElementById('authScreen').hidden = false;
          return;
        }
        await sair();
        document.getElementById('adminShell').hidden = true;
        document.getElementById('authScreen').hidden = false;
        mostrarToast('Você saiu do painel.', 'info');
      });
    }

    document.getElementById('btnAddService').addEventListener('click', () => abrirModalServico(null));

    document.getElementById('srvPhotoInput').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const comp = await comprimirImagem(file, { maxDimension: 900, quality: 0.8 });
        servicoFotoPendente = comp;
        servicoRemoverFoto = false;

        const preview = document.getElementById('srvPhotoPreview');
        preview.innerHTML = renderBlurImage({
          src: comp.dataUrl,
          alt: 'Prévia',
          seed: 'corte',
          loading: 'eager',
        });
        hidratarBlurImages(preview);

        const infoEl = document.getElementById('srvCompressInfo');
        infoEl.hidden = false;
        infoEl.textContent = `Imagem otimizada: de ${formatarBytes(comp.originalSize)} para ${formatarBytes(comp.compressedSize)}.`;
        document.getElementById('srvRemovePhoto').hidden = false;
      } catch (err) {
        mostrarToast(err.message, 'error');
      }
    });

    document.getElementById('srvRemovePhoto').addEventListener('click', () => {
      servicoFotoPendente = null;
      servicoRemoverFoto = true;
      const preview = document.getElementById('srvPhotoPreview');
      preview.innerHTML = renderBlurImage({
        src: '',
        alt: 'Sem foto',
        seed: (servicoEditando && servicoEditando.blurSeed) || 'corte',
      });
      document.getElementById('srvPhotoInput').value = '';
      document.getElementById('srvCompressInfo').hidden = true;
      document.getElementById('srvRemovePhoto').hidden = true;
    });

    document.getElementById('serviceForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('srvSaveBtn');
      btn.disabled = true;
      btn.textContent = 'Salvando...';

      try {
        let fotoUrl = (servicoEditando && servicoEditando.fotoUrl) || '';
        let storagePath = (servicoEditando && servicoEditando.storagePath) || '';

        if (servicoRemoverFoto) {
          if (storagePath) await removerArquivoImagem(storagePath);
          fotoUrl = '';
          storagePath = '';
        }

        if (servicoFotoPendente) {
          const antigoPath = storagePath;
          const up = await salvarArquivoImagem(servicoFotoPendente, 'servicos');
          fotoUrl = up.url;
          storagePath = up.storagePath;
          if (antigoPath && antigoPath !== storagePath) {
            await removerArquivoImagem(antigoPath);
          }
        }

        const ordemPadrao =
          servicoEditando && servicoEditando.ordem != null
            ? servicoEditando.ordem
            : ((dados.servicos && dados.servicos.length) || 0) + 1;

        await salvarServico({
          id: servicoEditando && servicoEditando.id,
          nome: document.getElementById('srvNome').value,
          preco: Number(document.getElementById('srvPreco').value),
          duracao: Number(document.getElementById('srvDuracao').value),
          descricao: document.getElementById('srvDescricao').value,
          destaque: document.getElementById('srvDestaque').checked,
          blurSeed: (servicoEditando && servicoEditando.blurSeed) || gerarIdSimples('corte'),
          ordem: ordemPadrao,
          fotoUrl,
          storagePath,
        });

        fecharModais();
        mostrarToast(servicoEditando ? 'Serviço atualizado!' : 'Novo serviço adicionado!', 'success');
        await recarregarERenderizar();
      } catch (err) {
        mostrarToast((err && err.message) || 'Erro ao salvar serviço.', 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Salvar serviço';
      }
    });

    const configurarTrocaFotoDestaque = (inputId, removeBtnId, infoId, campoUrl, campoPath, pasta) => {
      document.getElementById(inputId).addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const comp = await comprimirImagem(file, { maxDimension: 1280, quality: 0.8 });
          const antigo = dados.info && dados.info[campoPath];
          const up = await salvarArquivoImagem(comp, pasta);
          await salvarInfo({ [campoUrl]: up.url, [campoPath]: up.storagePath });
          if (antigo && antigo !== up.storagePath) await removerArquivoImagem(antigo);

          const msgEl = document.getElementById(infoId);
          msgEl.hidden = false;
          msgEl.textContent = `Foto salva e reduzida de ${formatarBytes(comp.originalSize)} para ${formatarBytes(comp.compressedSize)}.`;
          mostrarToast('Foto atualizada!', 'success');
          await recarregarERenderizar();
        } catch (err) {
          mostrarToast((err && err.message) || 'Erro ao enviar foto.', 'error');
        } finally {
          e.target.value = '';
        }
      });

      document.getElementById(removeBtnId).addEventListener('click', async () => {
        if (!confirm('Remover esta foto e voltar ao fundo borrado?')) return;
        try {
          const antigo = dados.info && dados.info[campoPath];
          await salvarInfo({ [campoUrl]: '', [campoPath]: '' });
          if (antigo) await removerArquivoImagem(antigo);
          document.getElementById(infoId).hidden = true;
          mostrarToast('Foto removida.', 'success');
          await recarregarERenderizar();
        } catch (err) {
          mostrarToast((err && err.message) || 'Erro ao remover foto.', 'error');
        }
      });
    };

    configurarTrocaFotoDestaque(
      'inputAboutPhoto',
      'btnRemoveAboutPhoto',
      'aboutCompressInfo',
      'sobreFotoUrl',
      'sobreStoragePath',
      'sobre'
    );
    configurarTrocaFotoDestaque(
      'inputHeroPhoto',
      'btnRemoveHeroPhoto',
      'heroCompressInfo',
      'heroFotoUrl',
      'heroStoragePath',
      'capa'
    );

    document.getElementById('btnAddGalleryPhoto').addEventListener('click', abrirModalGaleria);

    document.getElementById('galPhotoInput').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const comp = await comprimirImagem(file, { maxDimension: 1200, quality: 0.8 });
        galeriaFotoPendente = comp;
        const preview = document.getElementById('galPhotoPreview');
        preview.innerHTML = renderBlurImage({
          src: comp.dataUrl,
          alt: 'Prévia',
          seed: 'galeria-1',
          loading: 'eager',
        });
        hidratarBlurImages(preview);
        const infoEl = document.getElementById('galCompressInfo');
        infoEl.hidden = false;
        infoEl.textContent = `Otimizada: de ${formatarBytes(comp.originalSize)} para ${formatarBytes(comp.compressedSize)}.`;
      } catch (err) {
        mostrarToast(err.message, 'error');
      }
    });

    document.getElementById('galleryForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('galSaveBtn');
      btn.disabled = true;
      btn.textContent = 'Enviando...';

      try {
        if (!galeriaFotoPendente) {
          throw new Error('Escolha uma foto antes de salvar.');
        }
        const up = await salvarArquivoImagem(galeriaFotoPendente, 'galeria');
        await salvarItemGaleria({
          legenda: document.getElementById('galLegenda').value,
          formato: document.getElementById('galFormato').value,
          fotoUrl: up.url,
          storagePath: up.storagePath,
          ordem: Date.now(),
        });
        fecharModais();
        mostrarToast('Foto adicionada à galeria!', 'success');
        await recarregarERenderizar();
      } catch (err) {
        mostrarToast((err && err.message) || 'Erro ao salvar foto.', 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Salvar foto';
      }
    });

    document.getElementById('btnSaveHours').addEventListener('click', async () => {
      try {
        dados.horarios.observacao = document.getElementById('inputHoursNote').value.trim();
        await salvarHorarios(dados.horarios);
        mostrarToast('Horários salvos e atualizados no site!', 'success');
      } catch (err) {
        mostrarToast((err && err.message) || 'Erro ao salvar horários.', 'error');
      }
    });

    document.getElementById('holidayForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = document.getElementById('inputHolidayDate').value;
      const motivo = document.getElementById('inputHolidayReason').value.trim();
      if (!data) return;

      dados.horarios.feriados = Array.isArray(dados.horarios.feriados) ? dados.horarios.feriados : [];
      dados.horarios.feriados.push({ id: gerarIdSimples('fer'), data, motivo });

      try {
        await salvarHorarios(dados.horarios);
        document.getElementById('inputHolidayDate').value = '';
        document.getElementById('inputHolidayReason').value = '';
        mostrarToast('Dia fechado adicionado!', 'success');
        renderAbaHorarios();
      } catch (err) {
        mostrarToast((err && err.message) || 'Erro ao salvar data.', 'error');
      }
    });

    document.getElementById('infoWhatsapp').addEventListener('input', atualizarPreviewWpp);

    document.getElementById('infoForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await salvarInfo({
          nome: document.getElementById('infoNome').value.trim(),
          anoFundacao: document.getElementById('infoAno').value.trim(),
          slogan: document.getElementById('infoSlogan').value.trim(),
          heroTitulo: document.getElementById('infoHeroTitulo').value.trim(),
          heroSubtitulo: document.getElementById('infoHeroSubtitulo').value.trim(),
          sobreTitulo: document.getElementById('infoSobreTitulo').value.trim(),
          sobreTexto: document.getElementById('infoSobreTexto').value.trim(),
          endereco: document.getElementById('infoEndereco').value.trim(),
          cidadeEstado: document.getElementById('infoCidade').value.trim(),
          referencia: document.getElementById('infoReferencia').value.trim(),
          mapaQuery: document.getElementById('infoMapaQuery').value.trim(),
          whatsapp: document.getElementById('infoWhatsapp').value.trim(),
          whatsappMensagem: document.getElementById('infoWppMsg').value.trim(),
          instagram: document.getElementById('infoInstagram').value.trim(),
          facebook: document.getElementById('infoFacebook').value.trim(),
          tiktok: document.getElementById('infoTiktok').value.trim(),
        });
        mostrarToast('Informações salvas com sucesso!', 'success');
        await recarregarERenderizar();
      } catch (err) {
        mostrarToast((err && err.message) || 'Erro ao salvar informações.', 'error');
      }
    });
  }

  async function abrirPainel(email, demo) {
    emModoDemo = demo;
    document.getElementById('authScreen').hidden = true;
    document.getElementById('adminShell').hidden = false;
    document.getElementById('demoBanner').hidden = !demo;
    document.getElementById('adminUserEmail').textContent = email;

    await recarregarERenderizar();
    const hashTab = window.location.hash.replace('#', '');
    trocarAba(hashTab || 'servicos');
  }

  async function iniciar() {
    hidratarIcones();
    vincularEventos();

    if (!modoFirebaseAtivo()) {
      document.getElementById('btnGoogleLogin').hidden = true;
      document.getElementById('demoBox').hidden = false;
      return;
    }

    try {
      const redir = await verificarRedirectLogin();
      if (redir.status === 'negado') {
        mostrarErroAuth(
          `Acesso negado. A conta "${redir.email}" não tem permissão para editar este site.`
        );
      }
    } catch (err) {
      mostrarErroAuth((err && err.message) || 'Erro ao validar sessão.');
    }

    await observarAutenticacao((user) => {
      if (user) {
        abrirPainel(user.email, false);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})(window.Barbearia);
