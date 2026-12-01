# RM Digital Studio

Plataforma comercial estática de Rafael Menezes, com atendimento em Marabá e remoto. Gerador próprio sem dependências externas de build.

## Desenvolvimento

Node 20+. `npm run build` gera `dist/`, valida títulos e links internos. `npm start` serve a prévia em localhost:4173. `npm test` repete a validação estrutural. Defina `SITE_URL` com a URL HTTPS definitiva antes de gerar sitemap e canonical. No Render, `RENDER_EXTERNAL_URL` é usado como alternativa.

## Publicação

Render Static Site ou Cloudflare Pages: comando `npm run build`, pasta de saída `dist`, branch main. Não configurar fallback SPA. Configurar domínio próprio e redirecionar a URL anterior quando aplicável. Enviar `/sitemap.xml` ao Search Console após verificar domínio. O arquivo `404.html` é gerado; conferir comportamento de status HTTP no host.

## Conteúdo e contato

Editar `data.mjs` (serviços, regiões, guias, projetos e dados comerciais). Confirmar telefone e e-mail antes de divulgar. O briefing fica localmente no navegador e é encaminhado apenas por ação do usuário. As demonstrações do laboratório são fictícias, sem pagamento. Os projetos externos têm links e prévias sob demanda; as capas são representações visuais, não capturas. As fontes web são solicitadas ao Google Fonts com fallback local. Nenhuma análise, formulário de backend ou rastreador está habilitado.

## Verificações antes da divulgação

Conferir contatos, links externos, prévias, layout em navegadores reais e acessibilidade. Testar envio voluntário do briefing; medir Lighthouse e indexação. Não garantir posicionamento. Revisar conteúdo editorial e privacidade. A marca RM Digital Studio é provisória.
