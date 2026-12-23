# Digi.Urb | Comércio digital na Região Metropolitana de Sorocaba

O atlas estático em `site/` lê apenas os arquivos publicados. O mapa reúne seis anúncios em 197 CEPs. Os 500 pontos são referências de amostragem. A consulta de frete é feita por CEP. Datas indicam promessas de entrega. As duas rodadas de referência são de 21 e 22 de dezembro de 2026.

## Privacidade e acesso

O menu **Área privada** abre o ambiente protegido do Digi.Urb, que exige conta autorizada e senha. Dados, Infraestrutura e Histórico funcionam nesse ambiente. O Pages não recebe planilhas de infraestrutura nem autentica usuários. O seletor de período usa somente as rodadas disponíveis no atlas público. As bases públicas generalizadas já publicadas continuam acessíveis. As coletas do GitHub e as do ambiente privado têm armazenamento independente.

A versão pública representa todos os pontos pelo centro de células de 1 km no sistema SIRGAS 2000 / UTM 23S. Tabelas e CSVs públicos não contêm latitude ou longitude. Vários pontos podem coincidir. A generalização se aplica aos marcadores. As superfícies interpoladas mantêm o cálculo original. CEPs continuam públicos e podem indicar ruas. Mantenha as coordenadas originais no ambiente privado existente. Jamais carregue a base exata, respostas brutas, arquivos .env, tokens ou a pasta .state em um repositório público. O histórico do Git também é público.

## Administração

Abra Área privada e selecione Administração. As ações fretes e google usam o fluxo Digi.Urb em main. Publicar mapas solicita a republicação da versão validada do repositório. Os resultados da coleta privada não são enviados ao GitHub. O painel lê o índice público, valida cada rodada acessada e mostra o histórico e os erros de execução. A agenda do GitHub é informada pela última execução identificada. A previsão do ChatGPT é calculada segundo os horários registrados, sem consultar o serviço de automações.

Para uma execução manual pelo painel, use um token granular com Actions em leitura e escrita limitado a antoniobernardes/digiurb. O painel também funciona com a credencial configurada como segredo DIGIURB_ACTIONS_TOKEN no servidor privado. Nunca inclua credenciais nos arquivos do projeto. Outra opção é abrir Actions no GitHub e escolher a tarefa manualmente.

## Executar e validar

Use Node.js 24, sem bibliotecas adicionais. Na raiz do projeto execute `node coleta/testar.mjs`. As falhas simuladas usam uma pasta temporária. Para ver os mapas, sirva a pasta com `python -m http.server 8090 --bind 127.0.0.1 --directory site` e abra http://127.0.0.1:8090/. Use HTTP porque a abertura direta de index.html como arquivo impede carregamentos locais.

O comando `node coleta/painel.mjs` abre o serviço administrativo local em http://127.0.0.1:8787/. Ele só atende a máquina local. Permite testar, consultar ou retomar. O terminal mostra erros. A coleta local não publica automaticamente. Para reprocessar na nuvem use Actions → Digi.Urb → Run workflow → fretes. O resumo da execução é público e não contém tokens.

## Integração com antoniobernardes/digiurb

1. Trabalhe em uma ramificação baseada em main. Copie o conteúdo do pacote, inclusive .github, sem apagar arquivos existentes. Preserve ceps-v1.bin e LICENSE-CEPS.txt da raiz. Confira que retorno.html é idêntico ao original. A versão anterior do index está em legado.html.
2. Após validar, integre em main. Se Pages servir a raiz da branch, index.html encaminha para site/. Para atualização automática pelas ações, em Settings → Pages escolha GitHub Actions. O envio pelo Actions publica somente site/, incluindo a cópia de retorno.html na raiz publicada.
3. Em Settings → Secrets and variables → Actions, adicione a variável PUBLICAR_PAGES com valor sim. Execute validar e depois publicar. Confirme mapa, datas e retorno.html. Se a primeira publicação ainda estiver pendente, a página anterior continua na versão do GitHub Pages que foi publicada por último.
4. Para ativar o calendário, configure COLETAS_ATIVAS com valor sim. Desative a rotina duplicada no ChatGPT somente após confirmar o primeiro ciclo real. O agendador usa UTC. Fretes às segundas, 09h17 de Brasília. Google na primeira segunda do mês às 08h13. Pode haver atrasos. Confira a aba Actions periodicamente.
5. As operações de escrita da ação exigem permissão de conteúdo na main. Verifique regras de proteção. Se o GitHub bloquear um envio, o trabalho falha sem implantar uma rodada incompleta. O histórico é recuperável pelo Git. Para reverter, reverta o commit e republique.

## Mercado Livre

O coletor verifica os seis anúncios no primeiro CEP e reutiliza essas cotações. Salva parciais locais a cada 24 cotações e ao capturar erro. A retomada automática exige o mesmo dia, mesma cesta e até uma hora. Em Actions o cache é de melhor esforço. Nunca contém tokens. Para erros de rede, 408, 424, 429 e falhas de servidor há até quatro tentativas com espera progressiva e respeito a Retry-After. Uma espera solicitada acima de 180 s interrompe a rodada. Erros de autorização não recebem tentativas em sequência.

Para acesso autenticado, configure MELI_ACCESS_TOKEN como segredo do repositório. Para renovação opcional diante de HTTP 401, são necessários também MELI_CLIENT_ID, MELI_CLIENT_SECRET, MELI_REFRESH_TOKEN e ROTATION_TOKEN. Este último é um token GitHub restrito a este repositório, com permissão de escrita em Secrets de Actions, para o comando gh secret set. A renovação troca o refresh token e persiste primeiro o novo. Se a gravação falhar, confira a necessidade de autorizar novamente. Use apenas código revisado na main. Sem esses segredos, a coleta tenta a consulta pública e interrompe se for recusada. Não envie segredos pelo chat.

O arquivo coleta/reservas.json começa vazio. Para cada ID titular, cadastre uma lista de objetos com a estrutura de coleta/fixed.json e os campos approved igual a true e reason preenchido. Mantenha o mesmo grupo, valide produto, preço, dimensões e cotação antes de aprovar. A troca só é tentada por ausência do anúncio no controle (404). Registre o motivo sem dados privados. As séries são associadas pelo ID, nunca pela posição. A troca altera a comparabilidade da síntese.

## Pesquisa mensal

O código experimental consulta o Google Trends para Google Shopping Brasil nos 30 dias completos anteriores. Depende de uma interface web sujeita a bloqueios e alterações. Não usa a API oficial alfa. Os termos representam interesse relativo. A matriz de janeiro a outubro permanece como referência separada. Um erro preserva o último resultado e não bloqueia o fluxo semanal. A revisão dos termos, porte, preço e anúncios requer validação antes de alterar a cesta. Não há promoção automática de tendências para vendas comprovadas.

## Créditos

Organização de Antonio Bernardes. Dados e referências cartográficas constam na legenda. Avisos de licença em site/LICENSE-CEPS.txt e site/leaflet.txt.
