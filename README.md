# Germino Imóveis – Astro + Sveltia CMS + Vercel

Site estático e rápido, com painel em `/admin` para cadastrar imóveis sem mexer em código.
Cada publicação no painel vira um commit no GitHub, e a Vercel atualiza o site em cerca de 1 minuto.

## O que tem
- **Home** com busca, destaques e novidades
- **/imoveis**: listagem com filtros (finalidade, tipo, bairro, quartos, preço). Os filtros ficam na URL, então `/imoveis?finalidade=aluguel&bairro=Savassi` pode ser usado como destino de anúncio. UTMs, gclid e fbclid são mantidos.
- **/imoveis/[código-título]**: galeria com lightbox, ficha técnica, botão de WhatsApp com o código do imóvel e "imóveis parecidos"
- **/admin**: painel Sveltia CMS. As fotos do celular são redimensionadas e convertidas para WebP automaticamente.
- **/feed-meta.csv**: feed do catálogo de imóveis (Home Listings) do Meta. Vendidos e alugados saem sozinhos.
- **/sitemap.xml**, robots.txt, Open Graph e schema.org `RealEstateListing`
- **Rastreamento**: Meta Pixel (PageView, ViewContent, Lead no clique do WhatsApp) e Google Tag (`generate_lead`). Basta colar os IDs em *Configurações do site* no painel.

## Colocar no ar (uma vez só)

### 1. Vercel
1. Em vercel.com: **Add New → Project → Import** este repositório. O framework (Astro) é detectado sozinho.
2. Faça o deploy e anote a URL (ex.: `https://germino-imoveis.vercel.app`).
3. Se a URL for diferente de `germino-imoveis.vercel.app`, troque-a em:
   - `public/admin/config.yml` (`base_url`, `site_url`, `display_url`)
   - `public/robots.txt`
   - variável `SITE_URL` na Vercel (Settings → Environment Variables), ou direto em `astro.config.mjs`

### 2. Login do painel (GitHub OAuth App)
1. GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: `https://SEU-SITE`
   - Authorization callback URL: `https://SEU-SITE/api/callback`
2. Copie o **Client ID** e gere um **Client Secret**.
3. Na Vercel, em Settings → Environment Variables, crie `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` e faça um **Redeploy**.
4. Acesse `https://SEU-SITE/admin` e clique em *Entrar com GitHub*.

> Quem for editar precisa ter uma conta no GitHub com acesso de escrita ao repositório (Settings → Collaborators).

### 3. Domínio próprio (opcional)
Vercel → Project → Settings → Domains → adicione `www.suaimobiliaria.com.br` e siga as instruções de DNS. Depois atualize as URLs do passo 1.3 e a URL do OAuth App.

### 4. Catálogo do Meta (opcional)
Gerenciador de Comércio → Catálogo do tipo **Imóveis / Home listings** → Fontes de dados → **Feed programado** → URL `https://SEU-SITE/feed-meta.csv`, atualização diária.
O Meta exige **latitude/longitude** e fotos em JPG, PNG ou WebP. Preencha esses campos no painel (as fotos de exemplo em SVG não servem para o feed).

## Uso diário (para a imobiliária)
1. Acesse `/admin` e abra **Imóveis**.
2. **Novo imóvel**: preencha os campos, arraste as fotos (a primeira é a capa) e clique em **Publicar**.
3. **Vendeu ou alugou?** Abra o imóvel, mude o **Status** e publique. Ele fica com selo no site e sai do feed de anúncios.
4. **Dados da imobiliária** (WhatsApp, CRECI, Pixel): vá em **Configurações do site**.

## Desenvolvimento
```bash
npm install
npm run dev      # http://localhost:4321  (o painel local abre em /admin)
npm run build
```
- Conteúdo: `src/content/imoveis/*.md`, com o schema em `src/content.config.ts`
- Configurações: `src/data/site.json`
- Cores da marca: variáveis no topo de `src/styles/global.css` (amarelo #FFBF2D, dourado #DAC335 / #AA982A, grafite #151515)
- Logo: redesenhada em vetor em `src/components/Icone.astro`. Arquivos prontos em `public/brand/`: `logo-horizontal.png`, `logo-horizontal-branca.png`, `icone-512.png`, `icone-circulo.svg`, `icone-dourado.svg` e `og.png` (imagem de compartilhamento)
- Os imóveis e as fotos `exemplo-*.svg` são só demonstração. Apague-os quando cadastrar os reais.
