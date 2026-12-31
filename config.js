/**
 * =========================================================================
 *  CONFIGURAÇÃO PRINCIPAL DO SITE — EDITE APENAS AQUI
 * =========================================================================
 *  Troque os valores abaixo para refletir em todo o site automaticamente.
 */

// ★ NOME DA BARBEARIA (usado no cabeçalho, hero, rodapé, SEO e WhatsApp)
const NOME_DA_BARBEARIA = 'Barbearia Nome Aqui';

// ★ E-MAIL DO DONO (única conta Google autorizada a acessar o painel /admin)
// ATENÇÃO: coloque o mesmo e-mail também em firestore.rules e storage.rules
const EMAIL_DO_DONO = 'felipecruzbarboza117@gmail.com';

// ★ FUSO HORÁRIO (usado para calcular "Aberto agora" / "Fechado agora")
const FUSO_HORARIO = 'America/Sao_Paulo';

// ★ TEMPO MÁXIMO DE ESPERA PELO FIREBASE (em ms) antes de usar os dados de exemplo
const FIREBASE_TIMEOUT_MS = 4000;

// ★ COLEÇÕES / DOCUMENTOS NO FIRESTORE
const COLECOES = {
  servicos: 'servicos',
  galeria: 'galeria',
  configuracoes: 'configuracoes',
  docGeral: 'geral',
  docHorarios: 'horarios',
};

// ★ CHAVE LOCAL PARA MODO DEMONSTRAÇÃO (quando Firebase não está configurado)
const DEMO_STORAGE_KEY = 'barbearia_demo_state_v1';

// Exportação global (funciona abrindo o arquivo direto no navegador e no GitHub Pages)
window.Barbearia = window.Barbearia || {};
window.Barbearia.config = {
  NOME_DA_BARBEARIA,
  EMAIL_DO_DONO,
  FUSO_HORARIO,
  FIREBASE_TIMEOUT_MS,
  COLECOES,
  DEMO_STORAGE_KEY,
};

/**
 * =========================================================================
 *  CONFIGURAÇÃO DO FIREBASE
 * =========================================================================
 *  Passo a passo completo no arquivo README.md.
 *  1. Acesse https://console.firebase.google.com/
 *  2. Crie um projeto > Adicione um app da Web (</>)
 *  3. Copie os valores do objeto firebaseConfig e cole abaixo.
 *
 *  Enquanto os campos contiverem "COLE_AQUI", o site funciona normalmente
 *  em MODO DE EXEMPLO (dados fictícios para visualizar e testar sem banco).
 */

const FIREBASE_CONFIG = {
  apiKey: 'COLE_AQUI_SUA_API_KEY',
  authDomain: 'COLE_AQUI_SEU_AUTH_DOMAIN',
  projectId: 'COLE_AQUI_SEU_PROJECT_ID',
  storageBucket: 'COLE_AQUI_SEU_STORAGE_BUCKET',
  messagingSenderId: 'COLE_AQUI_SEU_MESSAGING_SENDER_ID',
  appId: 'COLE_AQUI_SEU_APP_ID',
};

function isFirebaseConfigurado() {
  const valores = Object.values(FIREBASE_CONFIG);
  return valores.every(
    (v) =>
      typeof v === 'string' &&
      v.trim().length > 0 &&
      !v.includes('COLE_AQUI') &&
      !v.includes('SEU_') &&
      !v.includes('SUA_')
  );
}

window.Barbearia = window.Barbearia || {};
window.Barbearia.firebaseConfig = {
  FIREBASE_CONFIG,
  isFirebaseConfigurado,
};
