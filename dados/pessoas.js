/*
 * Dados da árvore genealógica da família Cerqueira Dantas (lado materno).
 *
 * Regras:
 *  - Só parentes de sangue. Cônjuges e namorados não entram como pessoas;
 *    ficam na nota "relacao" (p. ex. "Casado com Maria Silva", "Namora com João Costa").
 *  - id: único, sem espaços nem acentos.
 *  - nome: o nome completo, ou o nome por que a pessoa é conhecida enquanto não se souber o completo.
 *    Sem nome (null), o cartão mostra "Nome por apurar".
 *  - alcunha: aparece entre «» por baixo do nome.
 *  - pais: ids dos pais QUE ESTÃO NA ÁRVORE, primeiro o pai e depois a mãe.
 *    Num primo, por exemplo, só entra o tio de sangue.
 *  - Datas: "AAAA-MM-DD", "AAAA-MM", "AAAA", ou "--MM-DD" quando não se sabe o ano.
 *    Texto livre também serve (p. ex. "c. 1890").
 *    Em falecimento, "?" quer dizer que faleceu mas não se sabe quando.
 *  - naturalidade: freguesia e concelho, para os livros paroquiais.
 *  - nota: texto curto que aparece no fim do cartão (p. ex. "Cerca de 10 filhos (por identificar)").
 *  - foto: caminho para a foto em fotos/. Opcional.
 *  - Os irmãos aparecem por ordem de nascimento. Se faltar alguma data, ficam pela ordem deste ficheiro,
 *    por isso escrevê-los pela ordem em que nasceram.
 */

const RAIZ = "eduarda";

const PESSOAS = [
  /* ===== Eu e a minha mãe ===== */
  {
    id: "eduarda",
    nome: "Eduarda Dantas Vieira",
    nascimento: "1998-05-03",
    naturalidade: "Fornelos",
    foto: "fotos/eduarda.jpg",
    pais: ["maria-de-fatima"],
  },

  /* ===== Filhos dos avós: a mãe e os irmãos ===== */
  {
    id: "maria-de-fatima",
    nome: "Maria de Fátima Cerqueira Dantas Vieira",
    nascimento: "1977-04-12",
    naturalidade: "Moreira",
    relacao: "Casada com Fernando Miguel Ferreira Vieira †",
    nota: "Casaram em 11/1997",
    foto: "fotos/maria-de-fatima.jpg",
    pais: ["antonio-fiuza", "custodia"],
  },
  {
    id: "alfredo",
    nome: "Alfredo Cerqueira Dantas",
    nascimento: "1980-03-26",
    relacao: "Casado com Patrícia",
    nota: "Padrinho da Eduarda",
    foto: "fotos/alfredo.jpg",
    pais: ["antonio-fiuza", "custodia"],
  },
  { id: "pedro-dantas", nome: "Pedro Dantas", nascimento: "--02-14", pais: ["alfredo"] },
  { id: "miguel-dantas", nome: "Miguel Dantas", pais: ["alfredo"] },
  {
    id: "antonio-cerqueira",
    nome: "António Cerqueira Dantas",
    nascimento: "1984-02-27",
    foto: "fotos/antonio-cerqueira.jpg",
    pais: ["antonio-fiuza", "custodia"],
  },

  /* ===== Avós maternos ===== */
  {
    id: "antonio-fiuza",
    nome: "António Fiúza Dantas",
    nascimento: "1951-03-20",
    relacao: "Casado com Custódia Franco Cerqueira Dantas",
    foto: "fotos/antonio-fiuza.jpg",
    pais: ["miguel-pereira-dantas", "maria-teresa-fiuza"],
  },
  {
    id: "custodia",
    nome: "Custódia Franco Cerqueira Dantas",
    nascimento: "1957-07-17",
    relacao: "Casada com António Fiúza Dantas",
    foto: "fotos/custodia.jpg",
    pais: ["anibal-cerqueira", "mae-custodia"],
  },

  /* ===== Lado do avô António: bisavós e irmãos do avô =====
     A ordem de nascimento dos irmãos está por confirmar. */
  {
    id: "miguel-pereira-dantas",
    nome: "Miguel Pereira Dantas",
    relacao: "Casado com Maria Teresa Fiúza",
  },
  {
    id: "maria-teresa-fiuza",
    nome: "Maria Teresa Fiúza",
    relacao: "Casada com Miguel Pereira Dantas",
  },
  {
    id: "jose-fiuza",
    nome: "José Fiúza Dantas",
    pais: ["miguel-pereira-dantas", "maria-teresa-fiuza"],
  },
  {
    id: "jose-carlos",
    nome: "José Carlos Portela Dantas",
    relacao: "Casado com Inês",
    pais: ["jose-fiuza"],
  },
  { id: "joao-filho-jose-carlos", nome: "João", pais: ["jose-carlos"] },
  { id: "alice", nome: "Alice Portela Dantas", pais: ["jose-fiuza"] },
  { id: "natalia", nome: "Natália Portela Dantas", pais: ["jose-fiuza"] },
  {
    id: "manuel-fiuza",
    nome: "Manuel Fiúza Dantas",
    nota: "Cerca de 10 filhos (por identificar)",
    pais: ["miguel-pereira-dantas", "maria-teresa-fiuza"],
  },

  /* ===== Lado da avó Custódia: bisavós e irmãs da avó =====
     A ordem de nascimento das irmãs está por confirmar. */
  {
    id: "anibal-cerqueira",
    nome: "Aníbal Cerqueira",
  },
  {
    id: "mae-custodia",
    nome: null, // mãe da avó Custódia, mulher do Aníbal Cerqueira
    relacao: "Casada com Aníbal Cerqueira",
  },
  {
    id: "gloria",
    nome: "Glória",
    relacao: "Casada com Alfredo Lima Fernandes",
    pais: ["anibal-cerqueira", "mae-custodia"],
  },
  {
    id: "vera",
    nome: "Vera Cerqueira Fernandes",
    relacao: "Casada com João Paulo Pires Viana",
    pais: ["gloria"],
  },
  { id: "joana-maria", nome: "Joana Maria Fernandes Viana", pais: ["vera"] },
  { id: "matilde-maria", nome: "Matilde Maria Fernandes Viana", pais: ["vera"] },
  { id: "elsa-sofia", nome: "Elsa Sofia Cerqueira Fernandes", pais: ["gloria"] },
  {
    id: "conceicao",
    nome: "Conceição",
    falecimento: "?",
    nota: "12 filhos (nomes por apurar)",
    pais: ["anibal-cerqueira", "mae-custodia"],
  },
];
