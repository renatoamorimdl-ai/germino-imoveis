import type { APIRoute } from 'astro';

export const prerender = false;

// Devolve o resultado para a janela do painel no formato que o Sveltia/Decap CMS espera.
function page(status: 'success' | 'error', content: object) {
  const msg = `authorization:github:${status}:${JSON.stringify(content)}`;
  return new Response(
    `<!doctype html><html><body><p>${status === 'success' ? 'Login concluído, pode fechar esta janela.' : 'Falha no login.'}</p>
<script>
(function () {
  function receive(e) {
    window.opener.postMessage(${JSON.stringify(msg)}, e.origin);
    window.removeEventListener('message', receive, false);
  }
  window.addEventListener('message', receive, false);
  window.opener && window.opener.postMessage('authorizing:github', '*');
})();
</script></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );
}

export const GET: APIRoute = async ({ url, cookies }) => {
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const saved = cookies.get('oauth_state')?.value;
  cookies.delete('oauth_state', { path: '/api' });

  if (!code || !state || state !== saved) return page('error', { message: 'Sessão de login inválida. Tente de novo.' });

  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: import.meta.env.GITHUB_CLIENT_ID ?? process.env.GITHUB_CLIENT_ID,
      client_secret: import.meta.env.GITHUB_CLIENT_SECRET ?? process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = (await res.json()) as { access_token?: string; error_description?: string };
  if (!data.access_token) return page('error', { message: data.error_description ?? 'Não foi possível obter o token.' });

  return page('success', { token: data.access_token, provider: 'github' });
};
