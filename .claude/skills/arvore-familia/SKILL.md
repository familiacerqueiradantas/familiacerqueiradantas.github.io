---
name: arvore-familia
description: Manter a árvore genealógica da família Cerqueira Dantas (lado materno) publicada em familiacerqueiradantas.github.io. Usar sempre que for preciso acrescentar ou corrigir pessoas, datas, naturalidades, relações ou fotos, registar curiosidades de família, ou mexer no desenho da árvore.
---

# Árvore genealógica Cerqueira Dantas

Site estático em GitHub Pages: https://familiacerqueiradantas.github.io/
Repo público `familiacerqueiradantas/familiacerqueiradantas.github.io`, publicado a partir do `main` na raiz.

É o lado materno. O lado paterno está noutro repo, com o mesmo desenho:
`/home/eduarda/Desktop/repositorios/familiaferreiravieira.github.io` (https://familiaferreiravieira.github.io/).
`arvore.js` e `estilo.css` foram copiados de lá. Se o desenho mudar num dos sites, perguntar à
Eduarda se a alteração deve passar também para o outro.
Diferença atual: só este site tem o campo `nota` (linha cinzenta no fim do cartão).

## Ficheiros

- `dados/pessoas.js`: **todos os dados**. `RAIZ` é a Eduarda; `PESSOAS` é a lista de pessoas.
- `arvore.js`: desenho e interação. Não tem dados.
- `estilo.css`: aspeto, ainda provisório (a estética fica para depois).
- `fotos/`: uma foto por pessoa, com o nome `<id>.jpg`, já recortada.
  Os originais ficam em `fotos/originais/`, **fora do git** (ver `.gitignore`).
- `notas/curiosidades.md`: curiosidades e histórias da família que não entram na árvore.
  **Fica fora do git** (está no `.gitignore`), porque o repo é público. Não fazer commit.

## Regras dos dados

- **Só parentes de sangue** do lado materno. A Eduarda leva em `pais` só a mãe.
  Cônjuges e namorados não entram como pessoas.
  Ficam na nota `relacao`: "Casado com X", "Casada com X", "Namora com Y", "Viúva de Z", etc.
- `id` único, sem espaços nem acentos, curto e legível (p. ex. `maria-de-fatima`). Ao mudar um id,
  atualizar todos os `pais` que o referem.
- `nome`: completo; enquanto não se souber, o nome por que a pessoa é conhecida.
  Quem se sabe que existe mas não tem nome fica com `nome: null` (o cartão diz "Nome por apurar")
  e um comentário a dizer quem é (p. ex. `// filha do tio X`).
- `alcunha`: aparece entre «» por baixo do nome.
- Não deduzir apelidos: "Tia X" fica "X" até se saber o nome completo.
- `pais`: só os pais que estão na árvore, **primeiro o pai e depois a mãe**. A ordem decide quem
  fica à esquerda no casal. Num primo, só entra o tio de sangue.
- Datas: `"AAAA-MM-DD"`, `"AAAA-MM"`, `"AAAA"`, ou `"--MM-DD"` quando só se sabe o dia e o mês
  (o cartão mostra "28/09 (ano por apurar)"). Texto livre também serve
  (`"c. 1890"`, `"22/08/2026 (a confirmar)"`).
  `falecimento: "?"` quer dizer que faleceu mas não se sabe quando. No lado paterno foi posto por
  dedução nos bisavós e trisavós (nascidos antes de ~1925); nos outros, só quando a Eduarda o indica (†).
- Pai ou mãe desconhecido: não se cria cartão, a não ser que haja informação sobre a pessoa.
  Meios-irmãos levam só o progenitor comum em `pais`.
- `nota`: texto curto no fim do cartão para o que não é data, naturalidade nem relação
  (p. ex. "Cerca de 10 filhos (por identificar)", "Padrinho da Eduarda", "Casaram em 11/1997").
  O cartão tem altura fixa: num nome de três linhas com relação longa, a nota tem de caber numa
  linha (cerca de 30 caracteres). Confirmar na captura que não fica cortada.
  Filhos que se sabe que existem mas não se conhecem: nota no pai/mãe em vez de cartões vazios,
  quando são muitos (é o caso do Manuel Fiúza e da Conceição).
- `naturalidade`: freguesia e concelho, o mais exato possível, porque serve para procurar os
  registos nos livros paroquiais. Se faltar, o cartão mostra "Naturalidade por apurar".
- Irmãos: aparecem por ordem de nascimento se todos tiverem data; senão, pela ordem do ficheiro.
  Por isso, escrever os irmãos pela ordem de nascimento.
- Fotos: quadradas, 400 px, JPEG, recortadas à volta da cara e dos ombros. Ver a foto original
  primeiro (com Read) para escolher o recorte; em fotos de grupo, confirmar quem é quem.
  ```bash
  python3 -I -c "
  import sys; from PIL import Image, ImageOps
  im = ImageOps.exif_transpose(Image.open(sys.argv[1])).convert('RGB')
  x, y, l = map(int, sys.argv[3:6])   # canto superior esquerdo e lado do quadrado
  im.crop((x, y, x + l, y + l)).resize((400, 400), Image.LANCZOS).save(sys.argv[2], quality=85, optimize=True)
  " fotos/originais/ORIGINAL.jpeg fotos/<id>.jpg X Y LADO
  ```
  Depois acrescentar `foto: "fotos/<id>.jpg"` à pessoa.

## Como a árvore se comporta

- A "linha direta" é a Eduarda e os seus antepassados. Até aos avós aparecem sempre.
- Na linha direta, o "+" lateral mostra os irmãos e o "+" de cima mostra os pais (acima dos avós).
- Nas outras pessoas, o "+" de baixo mostra os filhos.
- Acima dos avós, o lado do avô cresce para a esquerda e o da avó para a direita. Em cada casal,
  os irmãos do marido ficam à esquerda dele e os da mulher à direita dela.
- Quando um irmão de um antepassado tem descendentes abertos, pode haver linhas que se cruzam.
  É inevitável num desenho plano.
- Limitação conhecida: se a mesma pessoa for antepassada por dois caminhos (primos que casaram
  entre si), o desenho não está preparado para isso. Avisar antes de introduzir um caso destes.
- Erros nos dados (id repetido, pai que não existe, pessoa solta) aparecem numa caixa vermelha
  no topo da página.

## Verificar antes de publicar

Abrir `index.html` no browser (funciona a partir do ficheiro, sem servidor) ou tirar uma captura:
```bash
google-chrome --headless=new --disable-gpu --hide-scrollbars --window-size=1600,1000 \
  --screenshot=/caminho/do/scratchpad/arvore.png "file://$PWD/index.html#tudo"
```
`#tudo` abre a árvore toda. Confirmar que não aparece a caixa de erros.

## Git

- Identidade local do repo: `familiacerqueiradantas` com o email noreply da conta. Não usar a global.
- O remote usa o alias SSH `github-cerqueira` (chave `~/.ssh/id_ed25519_cerqueira`, que é deploy key do repo).
  A chave do lado paterno (`github-familia`) não serve aqui: cada deploy key só dá acesso a um repo.
- Fazer commit e push só quando a Eduarda pedir.

## Privacidade

O site e o repo são públicos. As datas completas de pessoas vivas ficam visíveis a qualquer pessoa.
No lado paterno foi decisão da Eduarda incluí-las. Não pôr no site moradas, contactos, nem histórias
sensíveis; essas vão para `notas/curiosidades.md`.

## Curiosidades

Quando a Eduarda contar algo útil ou curioso que não cabe na árvore (alcunhas, emigração,
profissões, casas de família, histórias, pistas de pesquisa, de onde veio cada informação),
registar em `notas/curiosidades.md`, na secção da pessoa ou do ramo, com a fonte quando houver.
