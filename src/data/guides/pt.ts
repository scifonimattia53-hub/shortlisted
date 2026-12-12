import type { Guide } from './types';

export const ptGuides: Guide[] = [
  {
    id: 'ats-guide',
    locale: 'pt',
    slug: 'curriculo-compativel-ats-guia',
    title: 'Currículo compatível com ATS: como os sistemas de triagem realmente funcionam',
    metaDescription: 'Entenda como plataformas ATS como Gupy, Workday e Greenhouse leem seu currículo sem mitos, quais erros de formatação atrapalham a leitura e como montar um arquivo limpo em Word.',
    quickAnswer: 'Um sistema ATS (Applicant Tracking System) é um banco de dados de recrutamento que extrai as informações do seu currículo em campos pesquisáveis — na maioria das vezes não existe um "robô que reprova 75% dos candidatos sozinho". Os problemas acontecem quando colunas duplas, caixas de texto ou gráficos embaralham a leitura do arquivo.',
    updatedAt: '2026-12-12',
    readingTime: '7 min de leitura',
    sections: [
      {
        heading: 'O que acontece na prática quando você envia seu currículo em uma plataforma?',
        paragraphs: [
          'No Brasil e em processos seletivos internacionais, empresas usam plataformas como Gupy, Kenoby, Workday, Greenhouse e Lever para organizar centenas ou milhares de inscrições por vaga.',
          'Quando você anexa seu arquivo, o leitor automático (parser) separa seus dados de contato, cargos, datas, formação e ferramentas. Se o currículo usa barras de progresso para habilidades, tabelas complexas ou caixas de texto flutuantes, o sistema pode misturar datas ou ignorar palavras-chave importantes.'
        ]
      },
      {
        heading: 'Currículo visual em duas colunas vs. currículo limpo em coluna única',
        paragraphs: [
          'Um documento em coluna única garante leitura linear de cima para baixo tanto para o sistema ATS quanto para a pessoa recrutadora.'
        ],
        table: {
          headers: ['Elemento', 'Currículo gráfico com colunas', 'Currículo em Word coluna única (ATS)'],
          rows: [
            ['Fluxo de leitura', 'Colunas laterais, ícones e caixas de texto', 'Ordem linear de cima para baixo'],
            ['Formato do arquivo', 'PDF exportado como imagem ou layout pesado', 'Arquivo .docx limpo (ou PDF com texto selecionável)'],
            ['Nível de habilidades', 'Barras gráficas ou estrelinhas (ilegíveis)', 'Lista textual objetiva dividida por área'],
            ['Dados de contato', 'Inseridos no cabeçalho do Word', 'Escritos diretamente no corpo da primeira página'],
            ['Títulos das seções', 'Nomes criativos ("Minha Jornada", "Sobre")', 'Títulos padrão ("Experiência", "Habilidades", "Formação")']
          ]
        }
      },
      {
        heading: 'Quais ajustes simples evitam falhas na leitura do seu currículo?',
        paragraphs: [
          'Não use truques como texto branco escondido no fundo da página — plataformas modernas identificam ou ignoram isso. Foque em estrutura e clareza:'
        ],
        bullets: [
          'Use títulos de seção padrão: Resumo Profissional, Experiência Profissional, Habilidades, Formação Acadêmica e Certificações.',
          'Padronize todas as datas (ex.: Março 2023 – Atual) logo abaixo ou ao lado do cargo.',
          'Escreva tanto a sigla quanto o termo completo das competências principais (ex.: "Gestão de Relacionamento com o Cliente (CRM)").',
          'Mantenha nome, telefone, e-mail, cidade/estado e link do LinkedIn no corpo principal da página, fora do cabeçalho do Word.'
        ]
      }
    ],
    faqs: [
      { question: 'Sistemas como a Gupy reprovam currículos automaticamente por causa do layout?', answer: 'A triagem final é conduzida por pessoas recrutadoras usando filtros e palavras-chave. Porém, se um layout gráfico impedir a leitura correta do texto, seu perfil pode não aparecer nas buscas internas.' },
      { question: 'É melhor enviar currículo em Word (.docx) ou PDF?', answer: 'Quando a plataforma não exige exclusivamente PDF, o arquivo .docx costuma ter a leitura mais consistente entre diferentes sistemas ATS. Se enviar PDF, teste antes se todo o texto pode ser selecionado e colado na ordem certa.' },
      { question: 'Devo colocar foto no currículo no Brasil ou para vagas no exterior?', answer: 'Hoje a foto não é necessária na maioria dos processos no Brasil e deve ser evitada sempre em candidaturas para EUA, Reino Unido e Canadá.' }
    ]
  },
  {
    id: 'ai-tailoring-guide',
    locale: 'pt',
    slug: 'adaptar-curriculo-vaga-ia',
    title: 'Como adaptar seu currículo para uma vaga com IA sem parecer robótico',
    metaDescription: 'Passo a passo prático em 4 etapas para usar prompts de IA e alinhar seu currículo a uma vaga real sem inventar experiência nem usar clichês.',
    quickAnswer: 'Para adaptar seu currículo com IA sem perder autenticidade, nunca peça para "reescrever meu currículo inteiro do zero". Use a IA primeiro para extrair os 8 a 10 requisitos principais da vaga, compare com suas experiências reais e ajuste apenas os tópicos relevantes com resultados concretos.',
    updatedAt: '2026-12-12',
    readingTime: '6 min de leitura',
    sections: [
      {
        heading: 'Por que currículos gerados sem critério pela IA chamam atenção pelo motivo errado?',
        paragraphs: [
          'Quando alguém cola a descrição da vaga e pede para a IA refazer todo o currículo, o resultado costuma vir cheio de adjetivos genéricos ("profissional dinâmico focado em resultados") e responsabilidades exageradas.',
          'Recrutadores leem dezenas de textos idênticos por semana e reconhecem esse padrão rapidamente. A IA funciona muito melhor como assistente de comparação entre seu histórico real e os critérios da vaga.'
        ]
      },
      {
        heading: 'Qual é o passo a passo em 4 etapas para adaptar seu currículo com segurança?',
        paragraphs: [
          'Mantenha um currículo-mestre completo com todos os seus projetos e siga esta ordem para cada vaga prioritária:'
        ],
        bullets: [
          'Etapa 1 – Extraia os requisitos da vaga: peça para a IA listar as principais ferramentas, entregas e termos exatos repetidos na descrição.',
          'Etapa 2 – Compare com seu currículo-mestre: identifique experiências que você já tem, mas que estavam descritas com palavras diferentes.',
          'Etapa 3 – Reescreva 3 a 4 tópicos com limites claros: instrua o prompt a usar apenas fatos presentes no seu histórico, proibindo habilidades inventadas.',
          'Etapa 4 – Revisão em voz alta: leia cada linha e confirme se você consegue explicar aquele resultado com detalhes na entrevista.'
        ]
      },
      {
        heading: 'Diferença entre um prompt genérico e um prompt estruturado',
        paragraphs: [
          'Regras claras no comando evitam exageros e mantêm seu texto natural.'
        ],
        table: {
          headers: ['Critério', 'Prompt genérico ("Melhore meu currículo")', 'Prompt estruturado baseado em fatos'],
          rows: [
            ['Fidelidade ao histórico', 'Tende a inventar ou exagerar competências', 'Usa exclusivamente dados do seu currículo-mestre'],
            ['Estilo do texto', 'Clichês e palavras vazias', 'Linguagem profissional direta e natural'],
            ['Alinhamento com a vaga', 'Superficial', 'Incorpora os termos exatos da descrição da vaga'],
            ['Segurança na entrevista', 'Risco de perguntas difíceis de sustentar', 'Cada tópico reflete uma entrega real sua']
          ]
        }
      }
    ],
    faqs: [
      { question: 'Recrutadores percebem quando o candidato usou IA no currículo?', answer: 'Percebem facilmente quando há excesso de frases prontas e superlativos. Quando você usa a IA apenas para analisar a vaga e revisa cada frase com seu próprio vocabulário, o resultado fica claro e natural.' },
      { question: 'Preciso adaptar o currículo para toda vaga em que me inscrevo?', answer: 'Concentre a adaptação completa nas vagas mais aderentes ao seu perfil. Para oportunidades muito parecidas, ajustar o resumo inicial e destacar os resultados mais relevantes costuma bastar.' },
      { question: 'Adaptar o currículo garante aprovação ou entrevista?', answer: 'Nenhum método garante entrevistas ou contratação, pois a decisão depende de orçamento, timing da empresa e concorrência. Um currículo bem alinhado apenas garante que sua experiência relevante seja encontrada com clareza.' }
    ]
  }
];
