# Barbearia — Site Profissional + Painel do Dono

Site moderno, *mobile first* e leve em HTML, CSS e JavaScript puros (sem frameworks pesados), organizado em **arquivos soltos na raiz** para subir facilmente no **GitHub** (sem precisar enviar pastas).

> **Modo demonstração automático:** enquanto o Firebase não estiver preenchido, o site já funciona perfeitamente com dados de exemplo — inclusive com um modo demonstração local no painel `/admin`.

---

## Arquivos do projeto (todos na raiz)

- `index.html` — Página pública da barbearia
- `admin.html` — Painel oculto do dono (no GitHub Pages abre em `/admin`)
- `styles.css` — Todo o visual do site e do painel
- `config.js` — ★ `NOME_DA_BARBEARIA`, `EMAIL_DO_DONO` e `FIREBASE_CONFIG`
- `app.js` — Lógica da página pública
- `admin.js` — Lógica do painel do dono
- `firestore.rules` e `storage.rules` — Regras de segurança do Firebase
- `.nojekyll` e `.gitignore` — Configuração para GitHub Pages e Git

---

## 1. Alterar o nome, o e-mail do dono e o Firebase

Abra o arquivo [`config.js`](./config.js) e edite os campos no topo:

```js
const NOME_DA_BARBEARIA = 'Barbearia Nome Aqui';
const EMAIL_DO_DONO = 'felipecruzbarboza117@gmail.com';
```

E logo abaixo, no mesmo arquivo, substitua os valores `COLE_AQUI_...` de `FIREBASE_CONFIG` pelas credenciais do seu app Web no Firebase.

> **Importante:** mantenha exatamente o mesmo e-mail de `EMAIL_DO_DONO` em [`firestore.rules`](./firestore.rules) e [`storage.rules`](./storage.rules).

---

## 2. Criar o projeto no Firebase

1. Acesse o [Console do Firebase](https://console.firebase.google.com/) e clique em **Adicionar projeto**.
2. Na tela inicial do projeto, clique no ícone da Web **`</>`**, registre o app e copie o objeto `firebaseConfig` para o [`config.js`](./config.js).
3. Ative os três serviços:
   - **Build → Firestore Database**: modo de produção (região `southamerica-east1`).
   - **Build → Storage**: bucket padrão.
   - **Build → Authentication**: ative o login com **Google**.
4. Aplique as regras de segurança:
   - Em **Firestore Database → Regras**, cole o conteúdo de [`firestore.rules`](./firestore.rules) e publique.
   - Em **Storage → Regras**, cole o conteúdo de [`storage.rules`](./storage.rules) e publique.

---

## 3. Subir no GitHub e publicar no GitHub Pages

1. No repositório do GitHub, clique em **Add file → Upload files**.
2. Clique em **choose your files** e selecione todos os arquivos do site (não há pastas para enviar):
   - `index.html`, `admin.html`, `styles.css`, `config.js`, `app.js`, `admin.js`, `firestore.rules`, `storage.rules`, `README.md`, `.nojekyll`, `.gitignore`
3. Clique em **Commit changes**.
4. Em **Settings → Pages**, escolha **Deploy from a branch → `main` / `/ (root)` → Save**.
5. Em **Firebase → Authentication → Settings → Domínios autorizados**, adicione o domínio do seu site (ex.: `cybervoidsystems-hue.github.io`).
6. Acesse:
   - Site público: `https://cybervoidsystems-hue.github.io/`
   - Painel do dono (não divulgado): `https://cybervoidsystems-hue.github.io/admin`

---

## 4. Testar no seu computador

- **Abertura direta:** basta dar duplo clique em `index.html` (ou `admin.html`).
- **Com servidor local (para testar login Google e Firebase):** use a extensão **Live Server** do VS Code, ou rode `npx serve .` / `python -m http.server 8000` na pasta do projeto.
