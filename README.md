# Antigravity em Português (PT-BR)

Tradução da interface do **Google Antigravity** (aplicativo para Windows) para o português do Brasil.

- Testada no **Antigravity 2.40.0**. Funciona em versões novas: a interface é sempre extraída da sua própria instalação.
- Traduz a interface inteira e os menus nativos (Arquivo, Exibir, Janela...). Suas mensagens, código, conversas e nomes de projetos nunca são alterados.
- Não precisa instalar Node, Python nem nada: o instalador usa o próprio Antigravity para rodar.
- Pode ser removida a qualquer momento, voltando exatamente aos arquivos originais.

> Projeto da comunidade, sem relação com o Google.

---

## Como instalar

1. **Baixe** o arquivo `antigravity-traducao-ptbr.zip` na página de [Releases](../../releases/latest).
   Ou, nesta página, clique em **Code → Download ZIP**.
2. **Extraia** o ZIP inteiro para uma pasta. Não rode o arquivo de dentro do WinRAR/7-Zip.
3. **Feche o Antigravity**, inclusive o ícone perto do relógio, se estiver lá.
4. Dê dois cliques em **`Instalar-Traducao.bat`**.
5. Quando aparecer `Pronto`, abra o Antigravity normalmente.

Se o Windows mostrar *"O Windows protegeu o computador"*, clique em **Mais informações → Executar assim mesmo**. Isso acontece com qualquer `.bat` baixado da internet.

### Instalou o Antigravity em outra pasta?

O padrão é `%LOCALAPPDATA%\Programs\antigravity`. Se o seu estiver em outro lugar, **arraste a pasta do Antigravity sobre o `Instalar-Traducao.bat`**.

## Depois de atualizar o Antigravity

Cada atualização oficial substitui os arquivos do aplicativo, e ele volta para o inglês. É só fechar o Antigravity e rodar **`Instalar-Traducao.bat`** de novo.

Para pegar as traduções novas, baixe a versão mais recente desta página antes.

## Como remover

Feche o Antigravity e dê dois cliques em **`Remover-Traducao.bat`**. Os arquivos originais guardados na instalação voltam, e o aplicativo fica em inglês de novo.

---

## O que o instalador altera

Somente dentro da pasta do Antigravity:

| Arquivo | Alteração |
|---|---|
| `resources\app.asar` | Faz o aplicativo carregar a interface traduzida e traduz os menus nativos. |
| `resources\web-bundle\` | Cópia da interface, extraída do próprio `language_server.exe` instalado, com o tradutor `ptbr-start.js`. |
| `Antigravity.exe` | Desliga a verificação de integridade do `app.asar`. Sem isso o aplicativo recusa o arquivo alterado. |

Os originais de cada versão ficam em `%LOCALAPPDATA%\Antigravity-PTBR\<versão>`, usados pelo **Remover**. A pasta é apagada na remoção.

O instalador:
- **não** acessa a internet;
- **não** lê conversas, chaves ou dados da sua conta;
- **não** instala nada fora dessas pastas;
- verifica se o aplicativo está fechado antes de mexer em qualquer arquivo e desfaz tudo se algo der errado no meio.

## Como a tradução funciona

O arquivo `traducao/ptbr-ui.js` traduz **somente o texto exibido na tela**, enquanto o aplicativo roda. Ele usa:
- o catálogo `traducao/ptbr-catalog.json`, com mais de 8.800 textos;
- regras para textos com números, como "Pensou por 12s", "89% usado" e "Limite de 5h".

O código do aplicativo não é reescrito. Isso é proposital: o Antigravity compara alguns textos internamente (por exemplo, títulos da paleta de comandos), e traduzir o código quebraria esses recursos.

Ficam em inglês:
- textos que surgiram em versões muito novas e ainda não estão no catálogo;
- descrições de plugins e habilidades de terceiros, que vêm do próprio plugin;
- a tela de boas-vindas da primeira execução.

## Problemas comuns

- **"Feche o Antigravity..."**: ele ainda está aberto, provavelmente na bandeja do Windows (perto do relógio). Clique com o botão direito no ícone, escolha Sair e rode de novo.
- **"O app.asar já foi alterado por outra ferramenta..."**: outro patch ou tradução já mexeu no Antigravity. Reinstale o Antigravity oficial e rode este instalador de novo.
- **"Esta versão do Antigravity mudou o carregador da interface..."**: uma atualização mudou algo que o instalador precisa. Nada foi alterado. Aguarde uma versão nova deste projeto.
- **Antivírus reclamou**: o instalador altera arquivos de outro programa, e alguns antivírus estranham isso. O código é aberto e está todo em `instalador/traducao.cjs`.

## Contribuindo com traduções

1. Edite `traducao/ptbr-catalog.json`. A chave é o texto original em inglês, exatamente como aparece no aplicativo; o valor é a tradução.
2. Para textos com partes variáveis (números, nomes), adicione uma regra em `translateDynamic` dentro de `traducao/ptbr-ui.js`.
3. Ao mudar o `ptbr-ui.js`, aumente a constante `VERSION` no topo do arquivo.
4. Rode `Instalar-Traducao.bat` de novo para ver o resultado.

Use português do Brasil, frases curtas e os termos que o próprio aplicativo já usa (conversa, projeto, espaço de trabalho, habilidade, plugin).

## Créditos e licenças

A base da tradução reúne o trabalho de vários projetos da comunidade, todos de código aberto:

- [Cambrith/antigravity-pt-br](https://github.com/Cambrith/antigravity-pt-br): catálogo e regras dinâmicas (MIT)
- [Emertels/Antigravity-Traducao-PTBR](https://github.com/Emertels/Antigravity-Traducao-PTBR) (MIT)
- [weesrnp/antigravity2-ptbr](https://github.com/weesrnp/antigravity2-ptbr) (MIT)
- Tradução PT-BR de OiAlexandre (MIT)
- [Riccardo-Vecchi/antigravity-plugin](https://github.com/Riccardo-Vecchi/antigravity-plugin): textos do complemento (0BSD)

As licenças completas estão em [`LICENCAS/`](LICENCAS). Este repositório é distribuído sob a licença MIT ([`LICENSE`](LICENSE)).

Antigravity é marca do Google. Este projeto não é afiliado nem endossado pelo Google.
