/**
 * Enquanto não existe nenhum usuário, quem abre o painel pode se tornar administrador.
 * Até lá, o assistente de instalação só responde para o IP liberado no D1
 * (tabela powerrh_setup_liberado, preenchida pelo painel da Cloudflare).
 * Sem linha na tabela, fica fechado para todos.
 */
export function ehRotaDeInstalacao(url: URL): boolean {
	let caminho = url.pathname;
	try {
		caminho = decodeURIComponent(caminho);
	} catch {
		return true;
	}
	caminho = caminho.toLowerCase().replace(/\/{2,}/g, '/');
	return caminho.startsWith('/_emdash/api/setup') || caminho.startsWith('/_emdash/admin/setup');
}

export async function instalacaoLiberada(request: Request, db: D1Database): Promise<boolean> {
	const { hostname } = new URL(request.url);
	if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
	try {
		const usuario = await db.prepare('SELECT 1 FROM users LIMIT 1').first();
		if (usuario) return true; // já há administrador: o próprio EmDash protege
	} catch {
		// banco ainda sem tabelas
	}
	const ip = request.headers.get('CF-Connecting-IP');
	if (!ip) return false;
	try {
		return !!(await db.prepare('SELECT 1 FROM powerrh_setup_liberado WHERE ip = ?1').bind(ip).first());
	} catch {
		return false;
	}
}
