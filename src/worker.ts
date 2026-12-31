import { EmDashWorker } from '@emdash-cms/cloudflare/worker';
import { ehRotaDeInstalacao, instalacaoLiberada } from './lib/primeiroAcesso';

export { EmDashRoom, EmDashRoomSite, PluginBridge } from '@emdash-cms/cloudflare/worker';

const MIDIA = '/_emdash/api/media/file/';

/** Guarda as imagens no cache da Cloudflare por 1 hora, para não ler o R2 a cada visita. */
export default class PowerRHWorker extends EmDashWorker {
	override async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);
		if (ehRotaDeInstalacao(url) && !(await instalacaoLiberada(request, (this.env as { DB: D1Database }).DB))) {
			return new Response('Instalação do painel fechada.', { status: 403 });
		}
		if (request.method !== 'GET' || !url.pathname.startsWith(MIDIA) || url.search || request.headers.has('Range')) {
			return super.fetch(request);
		}
		const cache = (caches as unknown as { default: Cache }).default;
		const chave = new Request(url.toString());
		const guardada = await cache.match(chave);
		if (guardada) return guardada;
		const resposta = await super.fetch(chave);
		if (resposta.status !== 200 || !resposta.headers.get('Content-Type')?.startsWith('image/')) return resposta;
		const paraCache = new Response(resposta.body, resposta);
		paraCache.headers.set('Cache-Control', 'public, max-age=3600');
		this.ctx.waitUntil(cache.put(chave, paraCache.clone()));
		return paraCache;
	}
}
