const QuizData = {
    china: {
        easy: [
            { q: "Qual grande estrutura foi construída para proteger a China de invasões?", options: ["Cristo Redentor", "Muralha da China", "Torre Eiffel", "Pirâmides"], ans: 1 },
            { q: "Qual é o rio mais importante para o início da civilização chinesa?", options: ["Rio Nilo", "Rio Amazonas", "Rio Amarelo", "Rio Ganges"], ans: 2 },
            { q: "Qual tecido luxuoso foi inventado na China Antiga e deu nome a uma rota comercial famosa?", options: ["Algodão", "Seda", "Lã", "Poliéster"], ans: 1 }
        ],
        medium: [
            { q: "Qual figura histórica foi o primeiro imperador a unificar a China (Dinastia Qin)?", options: ["Sun Tzu", "Confúcio", "Qin Shi Huang", "Mao Tsé-Tung"], ans: 2 },
            { q: "Que importante filosofia chinesa é baseada no conceito de equilíbrio do Yin e Yang?", options: ["Confucionismo", "Budismo", "Taoísmo", "Xintoísmo"], ans: 2 },
            { q: "Como o exército de terracota foi descoberto na China em 1974?", options: ["Em uma tumba por agricultores cavando um poço", "Submerso em um rio", "Dentro da Grande Muralha", "Escavado por ingleses"], ans: 0 }
        ],
        hard: [
            { q: "Durante qual Dinastia foi inventada a pólvora na China?", options: ["Dinastia Han", "Dinastia Tang", "Dinastia Ming", "Dinastia Qing"], ans: 1 },
            { q: "Qual era a verdadeira finalidade do complexo de guerreiros de terracota?", options: ["Proteger templos", "Acompanhar e proteger o Imperador Qin Shi Huang na vida após a morte", "Servir como arte decorativa", "Celebrar o fim da guerra"], ans: 1 },
            { q: "As 'Três Fontes do Pensamento Chinês' se referem a três doutrinas interagindo. Quais são?", options: ["Budismo, Taoísmo e Confucionismo", "Cristianismo, Xintoísmo, Hinduísmo", "Judaísmo, Islamismo, Budismo", "Taoísmo, Hinduísmo, Jainismo"], ans: 0 }
        ]
    },
    egito: {
        easy: [
            { q: "Qual rio era absolutamente essencial para a sobrevivência e agricultura do Egito Antigo?", options: ["Amarelo", "Nilo", "Tigre", "Amazonas"], ans: 1 },
            { q: "Como se chamavam as gigantescas construções usadas como tumbas para os faraós?", options: ["Zigurates", "Pirâmides", "Coliseus", "Templos de Pedra"], ans: 1 },
            { q: "O Faraó, na cultura egípcia, era considerado a encarnação viva de qual deus falcão?", options: ["Hórus", "Anúbis", "Rá", "Osíris"], ans: 0 }
        ],
        medium: [
            { q: "Como era chamado o complexo sistema de escrita dos egípcios antigos gravado em pedras?", options: ["Cuneiforme", "Fenício", "Hieróglifos", "Sânscrito"], ans: 2 },
            { q: "O processo de mumificação servia principalmente para:", options: ["Evitar epidemias", "Preservar o corpo perfeito para a vida após a morte", "Alimentar os deuses", "Produzir poções mágicas"], ans: 1 },
            { q: "Quem foi a última rainha da dinastia ptolomaica que governou o Egito?", options: ["Nefertiti", "Hatshepsut", "Cleópatra", "Ísis"], ans: 2 }
        ],
        hard: [
            { q: "A Pedra de Roseta foi crucial para decifrar hieróglifos porque trazia o mesmo texto em três línguas. Quais?", options: ["Hieróglifos, Demótico e Grego Antigo", "Hieróglifos, Latim e Hebraico", "Cuneiforme, Copta e Árabe", "Demótico, Arameu e Grego"], ans: 0 },
            { q: "Qual faraó da 18ª dinastia assumiu poderes plenos e passou a ser retratada usando a barba postiça e vestes de faraó rei?", options: ["Nefertari", "Cleópatra", "Sobekneferu", "Hatshepsut"], ans: 3 },
            { q: "Qual faraó promoveu uma revolução religiosa tentando instalar a crença monoteísta no deus sol Aton?", options: ["Ramsés II", "Tutancâmon", "Akhenaton", "Quéops"], ans: 2 }
        ]
    },
    brasil: {
        easy: [
            { q: "Qual país europeu iniciou a exploração e colonização do Brasil a partir de 1500?", options: ["França", "Espanha", "Portugal", "Inglaterra"], ans: 2 },
            { q: "Qual foi a primeira cidade nomeada como a capital do Brasil colônia?", options: ["Rio de Janeiro", "São Paulo", "Salvador", "Brasília"], ans: 2 },
            { q: "Qual figura histórica declarou a separação de Portugal no famoso evento na beira do Rio Ipiranga em 1822?", options: ["Dom João VI", "Tiradentes", "Zumbi dos Palmares", "D. Pedro I"], ans: 3 }
        ],
        medium: [
            { q: "O que foi a Lei Áurea assinada pela Princesa Isabel em 1888?", options: ["Tornou o Brasil república", "Aboliu formalmente a escravidão", "Declarou a Guerra do Paraguai", "Instituiu o voto feminino"], ans: 1 },
            { q: "Quem foi o presidente brasileiro conhecido como 'O Presidente Bossa Nova', que construiu Brasília nos anos 1950?", options: ["Getúlio Vargas", "João Goulart", "Juscelino Kubitschek", "Jânio Quadros"], ans: 2 },
            { q: "Qual movimento ocorrido em Minas Gerais em 1789 buscava a independência, motivado pelos impostos da Coroa, mas falhou?", options: ["Revolução Farroupilha", "Guerra de Canudos", "Inconfidência Mineira", "Revolta da Chibata"], ans: 2 }
        ],
        hard: [
            { q: "A longa e violenta Guerra de Canudos (1896), ocorrida no interior da Bahia, foi liderada por qual líder messiânico?", options: ["Padre Cícero", "Tiradentes", "Antônio Conselheiro", "Lampião"], ans: 2 },
            { q: "Durante a Ditadura Militar (1964-1985), qual documento legal outorgado radicalizou a repressão, fechou o Congresso e suspendeu o habeas corpus?", options: ["AI-1", "AI-2", "AI-5", " Constituição de 1967"], ans: 2 },
            { q: "Qual tratado assinado em 1494 entre potências católicas dividiu as terras recém descobertas fora da Europa entre Portugal e Espanha?", options: ["Tratado de Tordesilhas", "Tratado de Madri", "Bula Inter Coetera", "Tratado de Lisboa"], ans: 0 }
        ]
    }
};
