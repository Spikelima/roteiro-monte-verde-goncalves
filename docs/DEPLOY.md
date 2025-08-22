# 🚀 Guia de Deploy - GitHub Pages

Este guia te ajudará a publicar seu painel de roteiro na web gratuitamente usando o GitHub Pages.

## 📋 Pré-requisitos

- Conta no GitHub (gratuita)
- Git instalado no computador (opcional, pode usar interface web)
- Arquivos do projeto baixados

## 🌐 Método 1: Interface Web (Mais Simples)

### Passo 1: Criar Repositório
1. Acesse [GitHub.com](https://github.com) e faça login
2. Clique no botão **"New repository"** (verde)
3. Nome do repositório: `roteiro-monte-verde-goncalves`
4. Marque **"Public"** (necessário para GitHub Pages gratuito)
5. Marque **"Add a README file"**
6. Clique **"Create repository"**

### Passo 2: Upload dos Arquivos
1. No seu repositório, clique **"uploading an existing file"**
2. Arraste e solte todos os arquivos do projeto:
   - `index.html`
   - `style.css`
   - `app.js`
   - `README.md`
   - `.gitignore`
3. Escreva uma mensagem de commit: "Adicionar painel de roteiro"
4. Clique **"Commit changes"**

### Passo 3: Ativar GitHub Pages
1. Vá para **Settings** (aba no topo do repositório)
2. Role para baixo até **"Pages"** no menu lateral
3. Em **"Source"**, selecione **"Deploy from a branch"**
4. Selecione branch **"main"**
5. Mantenha pasta **"/ (root)"**
6. Clique **"Save"**

### Passo 4: Aguardar Deploy
- O GitHub levará 5-10 minutos para processar
- Uma mensagem verde aparecerá com sua URL
- Sua URL será: `https://SEU-USUARIO.github.io/roteiro-monte-verde-goncalves`

## 💻 Método 2: Linha de Comando

### Passo 1: Clonar/Inicializar
```bash
# Se já tem o repositório
git clone https://github.com/SEU-USUARIO/roteiro-monte-verde-goncalves.git
cd roteiro-monte-verde-goncalves

# Ou criar novo repositório local
git init
git remote add origin https://github.com/SEU-USUARIO/roteiro-monte-verde-goncalves.git
```

### Passo 2: Adicionar Arquivos
```bash
# Copiar todos os arquivos do projeto para a pasta
cp /caminho/dos/arquivos/* .

# Adicionar ao git
git add .
git commit -m "Adicionar painel de roteiro"
git push origin main
```

### Passo 3: Configurar Pages via GitHub CLI (opcional)
```bash
# Instalar GitHub CLI: https://cli.github.com/
gh auth login
gh repo create roteiro-monte-verde-goncalves --public --push --source=.
gh api repos/:owner/:repo/pages -f source=branch:main
```

## ⚙️ Configurações Avançadas

### Domínio Personalizado
1. Compre um domínio (ex: meuroteiro.com)
2. Em Settings > Pages > Custom domain
3. Digite seu domínio
4. Configure DNS no seu provedor:
   ```
   CNAME: www.meudominio.com -> SEU-USUARIO.github.io
   A: meudominio.com -> 185.199.108.153
   A: meudominio.com -> 185.199.109.153
   A: meudominio.com -> 185.199.110.153
   A: meudominio.com -> 185.199.111.153
   ```

### HTTPS (Automático)
- GitHub Pages ativa HTTPS automaticamente
- Aguarde alguns minutos após configurar domínio personalizado

### Actions Automáticas (CI/CD)
Crie `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2

    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: \${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./
```

## 🔧 Solução de Problemas

### ❌ Erro 404
- Verifique se o arquivo `index.html` está na raiz
- Aguarde até 10 minutos para propagação
- Verifique se o repositório é público

### ❌ CSS/JS não carrega
- Verifique caminhos relativos nos arquivos
- Certifique-se que não há barra inicial nas URLs
- Use caminhos relativos: `./style.css` não `/style.css`

### ❌ Site não atualiza
- Force refresh: Ctrl+F5 (Windows) ou Cmd+Shift+R (Mac)
- Limpe cache do navegador
- Aguarde alguns minutos para propagação

### ❌ Imagens não aparecem
- Verifique se imagens estão no repositório
- Use caminhos relativos
- Formatos suportados: JPG, PNG, GIF, SVG, WebP

## 📱 Testando Mobile

Após deploy, teste em:
- Chrome DevTools (F12 > Toggle Device)
- Dispositivos reais (iPhone, Android)
- [BrowserStack](https://browserstack.com) (gratuito para projetos open source)

## 🌟 Dicas de Performance

### Otimizar Imagens
```bash
# Comprimir imagens antes do upload
# Use ferramentas como TinyPNG ou Squoosh
```

### Minificar CSS/JS
```bash
# Online: https://www.minifier.org/
# Ou use build tools como Vite/Webpack
```

### Service Worker (Cache)
Adicione `sw.js` para cache offline:
```javascript
// sw.js
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
```

## 📊 Monitoramento

### Google Analytics
Adicione no `<head>` do `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### GitHub Insights
- Acesse `Insights` no repositório
- Veja `Traffic` para estatísticas de visitantes

## 🆘 Suporte

Se tiver problemas:
1. Verifique o [GitHub Status](https://www.githubstatus.com/)
2. Consulte [GitHub Pages Docs](https://docs.github.com/pages)
3. Abra uma [issue](https://github.com/SEU-USUARIO/roteiro-monte-verde-goncalves/issues)

---

**🎉 Parabéns!** Seu painel está agora online e acessível para o mundo todo!

**URL do seu projeto**: `https://SEU-USUARIO.github.io/roteiro-monte-verde-goncalves`

Compartilhe com amigos e familiares para ajudá-los a planejar viagens incríveis! ✨