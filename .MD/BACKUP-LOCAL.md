# Backup local do Velocity

Execute `bun run backup` a partir da raiz do projeto. O comando cria um snapshot consistente do SQLite e copia as mídias para uma pasta em `cms/backups/`, ignorada pelo Git. O segredo em `.env` não é incluído: guarde uma cópia separada em local seguro. Trate backups como dados confidenciais.

O snapshot do banco é transacional, mas a cópia dos arquivos de mídia acontece em seguida. Para uma cópia coerente entre banco e arquivos, pare o servidor e evite alterações no painel enquanto executa o backup.

Para restaurar, pare todos os servidores e mantenha uma cópia dos dados atuais. Copie `data.db` do backup escolhido para `cms/data.db` e o diretório `media` do mesmo backup para `cms/media`, preservando também o `.env` correspondente. Só então reinicie o projeto. Nunca substitua um banco em uso; dados criados após o backup não estarão na restauração.

Foi verificada a integridade de uma cópia do banco restaurada em pasta temporária, junto com o arquivo e o registro de uma imagem de teste. O procedimento não substituiu o banco de trabalho.
