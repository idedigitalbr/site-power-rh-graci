/**
 * Trava de gasto do R2. A Cloudflare não tem teto para o R2, então toda gravação
 * do EmDash passa por aqui antes de chegar ao bucket.
 * Franquia grátis: 10 GB, 1 milhão de operações classe A e 10 milhões classe B por mês.
 * Classe B (leituras) não é contada: o plano grátis do Workers (100 mil acessos/dia)
 * já a mantém perto de 3 milhões por mês.
 */
import { env } from 'cloudflare:workers';
import { createStorage as createR2Storage } from '@emdash-cms/cloudflare/storage/r2';
import { EmDashStorageError } from 'emdash';

export const LIMITE_TOTAL_BYTES = 8_000_000_000;
export const LIMITE_ARQUIVO_BYTES = 50_000_000; // cópias de segurança; fotos param em 10 MB no astro.config
export const LIMITE_CLASSE_A_MES = 800_000;

type Upload = ReturnType<typeof createR2Storage>['upload'];
type Corpo = Parameters<Upload>[0]['body'];

const recusar = (motivo: string) => new EmDashStorageError(motivo, 'UPLOAD_FAILED');

/** Soma operações classe A do mês no D1 e recusa ao passar do limite. */
async function contarClasseA(db: D1Database, quantas: number) {
	await db
		.prepare('CREATE TABLE IF NOT EXISTS powerrh_r2_uso (mes TEXT PRIMARY KEY, classe_a INTEGER NOT NULL)')
		.run();
	const linha = await db
		.prepare(
			'INSERT INTO powerrh_r2_uso (mes, classe_a) VALUES (?1, ?2) ' +
				'ON CONFLICT(mes) DO UPDATE SET classe_a = classe_a + ?2 RETURNING classe_a',
		)
		.bind(new Date().toISOString().slice(0, 7), quantas)
		.first<{ classe_a: number }>();
	if (!linha || linha.classe_a > LIMITE_CLASSE_A_MES) {
		throw recusar('Limite mensal de gravações do armazenamento atingido (proteção de custo zero).');
	}
}

/** Lê o corpo inteiro, parando assim que passar do limite por arquivo. */
async function lerCorpo(body: Corpo): Promise<Uint8Array> {
	const grande = () => recusar('Arquivo grande demais para o armazenamento (máximo de 50 MB).');
	if (body instanceof Uint8Array) {
		if (body.byteLength > LIMITE_ARQUIVO_BYTES) throw grande();
		return body;
	}
	const partes: Uint8Array[] = [];
	let total = 0;
	const leitor = body.getReader();
	for (;;) {
		const { done, value } = await leitor.read();
		if (done) break;
		total += value.byteLength;
		if (total > LIMITE_ARQUIVO_BYTES) {
			await leitor.cancel();
			throw grande();
		}
		partes.push(value);
	}
	const junto = new Uint8Array(total);
	let posicao = 0;
	for (const parte of partes) {
		junto.set(parte, posicao);
		posicao += parte.byteLength;
	}
	return junto;
}

export function createStorage(config: Record<string, unknown>) {
	const storage = createR2Storage(config);
	const { DB, MEDIA } = env as unknown as { DB: D1Database; MEDIA: R2Bucket };
	const enviar = storage.upload.bind(storage);
	const listar = storage.list.bind(storage);

	storage.upload = async (options) => {
		const body = await lerCorpo(options.body);
		// Cada página da listagem e a própria gravação são operações classe A.
		let usado = 0;
		let cursor: string | undefined;
		do {
			await contarClasseA(DB, 1);
			const pagina = await MEDIA.list({ cursor });
			for (const objeto of pagina.objects) usado += objeto.size;
			cursor = pagina.truncated ? pagina.cursor : undefined;
		} while (cursor);
		if (usado + body.byteLength > LIMITE_TOTAL_BYTES) {
			throw recusar('Armazenamento cheio: limite de 8 GB (proteção de custo zero).');
		}
		await contarClasseA(DB, 1);
		return enviar({ ...options, body });
	};

	storage.list = async (options) => {
		await contarClasseA(DB, 1);
		return listar(options);
	};

	return storage;
}
