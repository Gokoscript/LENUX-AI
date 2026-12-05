LENUX AI — versão inicial para Android

O que vem nesta versão:
- Interface web responsiva em preto e azul, inspirada em aplicativos de chat.
- Histórico de conversas salvo no armazenamento local do navegador.
- Personalidade editável.
- Três níveis de contexto/memória local: básica, média e Pro.
- Respostas transmitidas em streaming pela API Responses.
- Backend Cloudflare Worker para manter a chave da API fora do navegador.

IMPORTANTE:
1. Esta é uma base inicial, não um app Android nativo publicado.
2. O histórico e as preferências ficam neste navegador/aparelho. Ainda não há sincronização entre dispositivos.
3. A opção "Pro" aumenta a quantidade de mensagens enviadas como contexto; não é memória ilimitada.
4. As instruções personalizadas não podem remover as políticas obrigatórias do provedor.
5. A chave da API nunca deve ser colocada em index.html, no JavaScript do navegador ou em repositório público.
6. O modelo padrão é gpt-6.2-astra. Se sua conta API não tiver acesso a ele, defina OPENAI_MODEL para um modelo disponível na sua conta.

PUBLICAÇÃO (pelo Android):
A) Crie uma conta Cloudflare e abra Workers & Pages.
B) Crie um Worker chamado lenux-api e cole o conteúdo de worker.js no editor.
C) Em Settings > Variables and Secrets, adicione um item do tipo Secret:
   Nome: OPENAI_API_KEY
   Valor: sua chave da OpenAI API.
   Opcional: adicione OPENAI_MODEL como variável de texto se precisar trocar o modelo.
D) Publique o Worker. Anote a URL gerada.

OBSERVAÇÃO IMPORTANTE SOBRE A VERSÃO INICIAL:
Para a interface funcionar em um único domínio, o Worker precisa servir também os arquivos estáticos, ou a hospedagem da interface precisa encaminhar /api/chat para o Worker.
Para esta primeira versão, hospede a interface em um serviço estático e configure o endereço do Worker diretamente no campo de configurações da Lenux. O Worker de exemplo permite CORS aberto para facilitar o primeiro teste; antes de uso público, restrinja Access-Control-Allow-Origin ao domínio exato da interface.

E) Hospede index.html, manifest.webmanifest e sw.js em um serviço de hospedagem estática HTTPS.
F) Abra a Lenux no Chrome Android, entre em Configurações e cole a URL completa do Worker terminada em /api/chat no campo “Endereço do servidor da Lenux”. Salve.
G) No Chrome Android, menu ⋮ > Adicionar à tela inicial / Instalar app.

CUSTOS:
A API é cobrada separadamente do ChatGPT. Verifique preços, saldo, limites e uso na plataforma OpenAI antes de testar. Configure limites de gastos no painel da API.

Links oficiais:
- API Responses: https://developers.openai.com/api/reference/resources/responses/methods/create
- Segurança de chaves: https://help.openai.com/pt-br/articles/5112595-best-practices-for-api-key-safety
- Cloudflare Workers Secrets: https://developers.cloudflare.com/workers/configuration/secrets/
- Cloudflare Workers Dashboard: https://developers.cloudflare.com/workers/get-started/dashboard/
