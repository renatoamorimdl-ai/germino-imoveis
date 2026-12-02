import type { APIRoute } from 'astro';

export const prerender = false;

/**
 * Início do login do painel /admin com GitHub (OAuth).
 * Variáveis na Vercel: GITHUB_CLIENT_ID e GITHUB_CLIENT_SECRET (OAuth App do GitHub).
 */
export const GET: APIRoute = ({ url, cookies, redirect }) => {
  const clientId = import.meta.env.GITHUB_CLIENT_ID ?? process.env.GITHUB_CLIENT_ID;
  if (!clientId) return new Response('GITHUB_CLIENT_ID não configurado na Vercel.', { status: 500 });

  const state = crypto.randomUUID();
  cookies.set('oauth_state', state, { httpOnly: true, secure: true, sameSite: 'lax', path: '/api', maxAge: 600 });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: new URL('/api/callback', url.origin).href,
    scope: 'repo,user',
    state,
  });
  return redirect(`https://github.com/login/oauth/authorize?${params}`, 302);
};
