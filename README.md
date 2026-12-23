# Sora Anime

[Assistir à demonstração](https://sora-anime.onrender.com/) · [Verificações do projeto](https://github.com/AlissonGGR/Sora-Anime/actions)

Sora é um catálogo responsivo de histórias ilustradas. Escolha uma das seis séries, assista aos microepisódios e retome a reprodução na próxima visita. A demonstração inclui 12 vídeos originais de 16 segundos, com ilustrações geradas para o projeto e texto em português, sem áudio.

## Experimente

- Use a busca ou combine gênero, ano e inicial. A busca reconhece palavras com e sem acentos.
- Selecione um marcador para salvar uma série em **Minha lista**.
- Abra [Além das Nuvens](https://sora-anime.onrender.com/#serie/0), assista por alguns segundos e volte ao início. O cartão **Continuar assistindo** permite retomar o episódio.
- Alterne entre tema claro e escuro. A preferência, os favoritos e o progresso ficam no armazenamento local do navegador. Não há contas nem sincronização entre aparelhos.

## Código e execução

O projeto usa HTML, CSS, JavaScript e o player de vídeo do navegador. A pasta public contém tudo que o site precisa para funcionar.

| Caminho | Função |
| --- | --- |
| public/index.html | Estrutura da página e navegação |
| public/sora.css | Layout responsivo e temas |
| public/sora.js | Busca, filtros, rotas, player e persistência local |
| public/catalogo.js | Fichas de séries, episódios e transcrições |
| public/capas.webp | Ilustrações de capa |
| public/videos/ | Clipes MP4 identificados pelos índices da série e do episódio |
| verificar.cjs | Conferência das fichas e dos arquivos locais |

Com Node.js 22 ou superior, execute na raiz do projeto

~~~sh
node --check public/sora.js
node verificar.cjs
npx --yes http-server@14.1.1 public -a 127.0.0.1 -p 8790 -c-1
~~~

Abra http://127.0.0.1:8790. Para testar a retomada, use um servidor que aceite requisições HTTP Range e responda com 206 para trechos dos vídeos.

## Publicação

O GitHub Actions confere os scripts, os dados do catálogo e a presença das mídias a cada push e pull request. O Render acompanha a branch main e executa as verificações antes de publicar a pasta public como site estático. A hospedagem não exige servidor de aplicação ou banco de dados.

## Limites atuais

O progresso depende da ordem das séries e episódios no catálogo. Reordenar os itens pode associar dados locais a outro título. A duração exibida está ajustada aos clipes de 16 segundos. Para ampliar o acervo, os próximos passos são adotar identificadores permanentes e duração por episódio.
