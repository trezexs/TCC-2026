# -*- coding: utf-8 -*-
"""
Capítulo 2: Referencial Teórico
Monografia TCC - Sistema ValiDate
"""

def add_capitulo_2(doc, p_body, p_citacao_longa, h1, h2, h3, add_figura, add_table_data):
    h1("2 REFERENCIAL TEÓRICO")

    h2("2.1 A Dinâmica Operacional e Econômica do Micro e Pequeno Varejo Alimentar")
    p_body(
        "O comércio varejista de alimentos no Brasil é caracterizado por uma marcante dualidade estrutural. De um lado, "
        "encontram-se os conglomerados supermercadistas, atacarejos e redes multinacionais, que operam sob economias de escala, "
        "possuem infraestrutura de telecomunicações de ponta, utilizam sistemas de inteligência de negócios (Business Intelligence) "
        "e contam com quadros técnicos especializados para o controle de suprimentos. Do outro lado, encontra-se a expressiva "
        "massa de micro e pequenos varejistas de vizinhança — padarias, minimercados, hortifrutis, mercearias de bairro e açougues —, "
        "que constituem a base descentralizada de distribuição de gêneros de primeira necessidade à população (SEBRAE, 2023)."
    )
    p_body(
        "Esses pequenos empreendimentos apresentam características operacionais singulares que condicionam a sua gestão. "
        "Geralmente fundados em estruturas familiares, os estabelecimentos contam com equipes enxutas, nas quais os colaboradores "
        "acumulam múltiplas atribuições simultâneas: reposição de gôndolas, atendimento aos clientes, operação de frente de caixa, "
        "limpeza e recebimento de cargas de fornecedores. Essa sobrecarga crônica resulta em escassez de tempo para atividades "
        "administrativas e analíticas, relegando o controle de inventário a um plano secundário."
    )
    p_body(
        "Adicionalmente, o pequeno comerciante opera sob severas restrições orçamentárias. Ao contrário das grandes redes, que contam "
        "com folga financeira para negociar prazos dilatados de pagamento e absorver eventuais perdas operacionais, a microempresa depende "
        "do giro rápido de suas mercadorias para saldar os compromissos de curtíssimo prazo com fornecedores e manter as portas abertas. "
        "A margem de lucro líquido praticada nesse segmento é historicamente exígua, oscilando entre 2% e 5% da receita bruta. "
        "Nesse cenário de margens comprimidas, qualquer índice de descarte por perecibilidade reflete-se de maneira devastadora no resultado "
        "líquido da empresa, eliminando os ganhos obtidos na comercialização de dezenas de outros produtos intactos."
    )
    p_citacao_longa(
        "No ambiente do pequeno varejo alimentar, a margem de erro gerencial é praticamente nula. Enquanto uma grande rede consegue diluir "
        "quebras operacionais em volumes bilionários de movimentação, para a pequena mercearia de bairro o vencimento de um lote de queijos "
        "nobres ou embutidos nobres no estoque pode representar a anulação integral do lucro semanal de toda uma categoria de produtos.",
        "CHOPRA; MEINDL, 2011, p. 185"
    )

    h2("2.2 Gestão de Estoques e a Transição Paradigmática do FIFO para o FEFO")
    p_body(
        "A literatura clássica de administração de materiais e logística enfatiza que o estoque desempenha uma função de amortecimento "
        "entre a oferta e a demanda, assegurando a continuidade das operações frente às incertezas do mercado (BALLOU, 2006). Contudo, "
        "a natureza física e temporal das mercadorias exige métodos de controle estritamente adaptados à sua vulnerabilidade biológica."
    )
    p_body(
        "Historicamente, a indústria e o comércio convencional adotaram o método FIFO (First In, First Out) — conhecido no Brasil sob a sigla "
        "PEPS (Primeiro que Entra, Primeiro que Sai) — como padrão para a movimentação física e valoração de inventários. O modelo FIFO "
        "estabelece que os lotes que deram entrada cronologicamente primeiro no armazém devem ser os primeiros a serem expedidos ou disponibilizados "
        "ao consumidor final. Esse princípio opera com eficácia em estoques de bens não perecíveis ou duráveis (materiais de construção, ferragens, "
        "itens têxteis e eletrônicos), nos quais a obsolescência temporal é lenta e desvinculada de riscos biológicos."
    )
    p_body(
        "Entretanto, na gestão de produtos alimentares perecíveis e termossensíveis (laticínios, carnes, embutidos, massas frescas, "
        "pães embalados e sucos naturais), o método FIFO revela-se conceitualmente falho e perigoso. Na dinâmica cotidiana das cadeias de suprimentos, "
        "não é raro que um fornecedor entregue um lote recebido mais recentemente (segunda entrada) com um prazo de validade significativamente menor "
        "do que um lote recebido dias antes (primeira entrada). Essa distorção decorre da distribuição heterogênea dos centros de distribuição da indústria, "
        "de sobras de campanhas promocionais de atacadistas ou de oscilações no transporte refrigerado."
    )
    p_body(
        "Se o varejista mantiver a aplicação rígida do FIFO, ele priorizará a venda do lote que ingressou antes no estoque, mantendo retido o lote "
        "mais novo que, paradoxalmente, vencerá primeiro. O resultado inexorável é o envelhecimento precoce do lote retido no fundo das prateleiras, "
        "culminando em descarte compulsório. Surge, assim, a necessidade da transição paradigmática para o método FEFO (First Expire, First Out) "
        "— no Brasil denominado PVPS (Primeiro que Vence, Primeiro que Sai)."
    )

    add_table_data(
        "Tabela 1 – Comparativo Conceitual e Operacional: FIFO vs. FEFO no Varejo Alimentar",
        ["Dimensão de Análise", "Método FIFO (PEPS)", "Método FEFO (PVPS)"],
        [
            ["Critério Primário de Giro", "Ordem cronológica de entrada física no armazém.", "Data intrínseca de expiração da validade fabril."],
            ["Adequação a Perecíveis", "Baixa e perigosa: ignora diferenças de validade entre lotes.", "Ótima e recomendada: alinhada ao ciclo de degradação biológica."],
            ["Vulnerabilidade a Fornecedores", "Alta: lotes novos com validade curta vencem na prateleira.", "Nula: o lote mais próximo do vencimento sempre lidera a saída."],
            ["Complexidade de Controle", "Baixa: exige apenas registro da data de chegada da carga.", "Moderada/Alta: exige rastreamento estrito de datas de validade por lote."],
            ["Impacto no Desperdício", "Moderado a elevado em alimentos com shelf-life curto.", "Mínimo: maximiza a probabilidade de venda antes da expiração."],
            ["Exigência de Automação", "Executável por pranchetas ou conferência simplificada.", "Demanda suporte computacional e alarmes visuais automatizados."]
        ],
        fonte="Fonte: Elaborado pelos autores com base em Bowersox et al. (2014) e Ballou (2006)."
    )

    p_body(
        "Conforme sintetizado na Tabela 1, o método FEFO subordina a ordem de exposição e venda à vida útil remanescente do lote. "
        "Todavia, a aplicação prática do FEFO em pequenas mercearias esbarra na complexidade de sua execução manual. Para fiscalizar centenas "
        "de itens sem apoio de um sistema digital, o funcionário precisaria inspecionar diariamente, produto a produto, as letras minúsculas "
        "impressas pelo fabricante nas embalagens. Essa sobrecarga cognitiva explica por que o FEFO, embora teoricamente consagrado, "
        "costuma ser abandonado na prática dos pequenos comércios, a menos que seja sustentado por uma solução tecnológica leve e automatizada."
    )

    h2("2.3 Impactos Econômicos, Sociais e Ambientais das Perdas por Perecibilidade")
    p_body(
        "O desperdício de alimentos constitui um dos mais severos paradoxos e contradições do século XXI. Em escala planetária, a Organização "
        "das Nações Unidas para a Alimentação e a Agricultura (FAO, 2023) estima que aproximadamente um terço de todos os alimentos produzidos "
        "anualmente para consumo humano — equivalente a 1,3 bilhão de toneladas — seja perdido ou desperdiçado ao longo da cadeia produtiva e de "
        "comercialização. No Brasil, país que figura concomitantemente como um dos maiores produtores agropecuários globais e convive com bolsões "
        "de insegurança alimentar aguda, estima-se que mais de 26 milhões de toneladas de alimentos próprios para o consumo sejam descartadas a cada ano."
    )
    p_body(
        "Sob o enfoque econômico setorial, a ABRAS (2024) documenta que o índice médio de perdas operacionais nos supermercados brasileiros "
        "situa-se em torno de 1,84% sobre o faturamento bruto das empresas, totalizando perdas diretas que superam dezenas de bilhões de reais. "
        "Dentre os fatores geradores dessas quebras, a expiração do prazo de validade nos estoques e gôndolas responde por mais de 35% do montante total, "
        "superando outras causas recorrentes como furtos, avarias mecânicas de embalagens e erros de precificação na frente de caixa."
    )
    p_body(
        "A dimensão ecológica do desperdício de perecíveis é igualmente alarmante. Quando um produto alimentar atinge o vencimento e é "
        "destinado a aterros sanitários e lixões a céu aberto, todo o investimento de recursos naturais empregado em seu ciclo de vida — desde a "
        "água de irrigação agrícola, defensivos, fertilizantes, energia para refrigeração até combustíveis no transporte rodoviário — é sumariamente "
        "dissipado. Ademais, a decomposição anaeróbica da matéria orgânica em aterros é uma das maiores fontes emissoras de gás metano (CH4), "
        "cujo potencial de aquecimento global é aproximadamente 28 a 36 vezes superior ao do dióxido de carbono (CO2) em um horizonte de 100 anos (IPCC, 2022)."
    )
    p_citacao_longa(
        "A redução do desperdício de alimentos na ponta do varejo é considerada pelos cientistas do clima como uma das medidas de mitigação ambiental "
        "mais custo-efetivas do planeta. Cada alimento salvo do lixo nas gôndolas é uma vitória direta contra a emissão desnecessária de carbono, "
        "a degradação dos solos e o consumo predatório de água doce.",
        "FAO, 2023, p. 14"
    )

    h2("2.4 Marco Regulatório Brasileiro e Segurança Sanitária (CDC e ANVISA)")
    p_body(
        "No ordenamento jurídico brasileiro, a comercialização de produtos alimentares está submetida a um conjunto de normas rígidas "
        "destinadas a tutelar a saúde pública e os direitos fundamentais do consumidor. A presença de itens alimentares fora do prazo de validade "
        "estabelecido pelo fabricante não é tratada pela legislação como mero descuido mercantil ou infração leve, mas como ilícito grave "
        "sujeito a responsabilização administrativa, civil e criminal."
    )
    p_body(
        "O Código de Defesa do Consumidor (Lei Federal nº 8.078, de 11 de setembro de 1990), em seu Artigo 18, § 6º, Inciso I, estatui de "
        "maneira categórica e taxativa que são impróprios ao uso e consumo:"
    )
    p_citacao_longa(
        "I - os produtos cujos prazos de validade estejam vencidos;\n"
        "II - os produtos deteriorados, alterados, adulterados, avariados, falsificados, corrompidos, fraudados, nocivos à vida ou à saúde, "
        "perigosos ou, ainda, aqueles em desacordo com as normas regulamentares de fabricação, distribuição ou apresentação.",
        "BRASIL, Lei nº 8.078/1990, Art. 18"
    )
    p_body(
        "A Lei Federal nº 8.137/1990, que define crimes contra a ordem tributária, econômica e contra as relações de consumo, tipifica "
        "em seu Artigo 7º, Inciso IX, como crime punível com pena de detenção de 2 (dois) a 5 (cinco) anos ou multa, a conduta de vender, ter "
        "em depósito para vender ou expor à venda matéria-prima ou mercadoria em condições impróprias ao consumo."
    )
    p_body(
        "Complementarmente, no plano regulatório e sanitário, a Agência Nacional de Vigilância Sanitária (ANVISA), por intermédio da "
        "Resolução da Diretoria Colegiada - RDC nº 216/2004 (Regulamento Técnico de Boas Práticas para Serviços de Alimentação) e normativas "
        "correlatas de rotulagem e armazenamento, determina que mercadorias com prazos de validade expirados devem ser imediatamente "
        "segregadas, identificadas e retiradas da área de comercialização, mantidas em local próprio e devidamente identificado até sua "
        "devolução oficial ao fabricante ou destinação final ambientalmente adequada."
    )
    p_body(
        "Sob este aspecto jurídico-sanitário incontornável, impõe-se a resolução de uma contradição comumente observada em propostas "
        "ingênuas de gestão de estoque: sob hipótese alguma o varejista pode aplicar descontos promocionais em produtos já vencidos. "
        "Uma vez ultrapassada a data de expiração (dias de validade < 0), a margem de desconto admitida legalmente é estritamente zero (0%), "
        "sendo mandatório o bloqueio total da comercialização e o acionamento de fluxos de descarte ou logística reversa. Os mecanismos "
        "de desconto progressivo (como as faixas de 10%, 20% e 30% implementadas no sistema ValiDate) são legítimos e eficazes única e "
        "exclusivamente quando aplicados sobre mercadorias perfeitamente válidas, aptas para o consumo humano e que se encontrem dentro de "
        "uma janela temporal preventiva (antecedência de 30, 15 ou 7 dias antes do vencimento)."
    )

    h2("2.5 Arquiteturas de Software Modernas: Single Page Applications (SPA), Reatividade e Nuvem")
    p_body(
        "Para que uma solução computacional atenda com sucesso às peculiaridades do microvarejo de bairro, ela deve superar barreiras "
        "tradicionais de complexidade de instalação, custos de infraestrutura física de servidores locais e necessidade de suporte técnico "
        "presencial. O surgimento do padrão Single Page Application (SPA), aliado à evolução do ecossistema JavaScript/TypeScript e dos "
        "serviços Serverless em nuvem, redefiniu o desenvolvimento de aplicações corporativas leves e acessíveis."
    )
    p_body(
        "Diferentemente dos modelos web tradicionais de renderização no servidor (Server-Side Rendering clássico), nos quais cada interação "
        "do usuário deflagra uma requisição síncrona com recarregamento integral da página (Full Page Reload), uma SPA carrega um único documento "
        "HTML base e seus respectivos bundles de scripts na inicialização. A partir desse momento, toda a navegação e atualização da interface "
        "ocorre assincronamente no lado do cliente (Client-Side), por meio da manipulação dinâmica do Document Object Model (DOM) e de trocas "
        "de dados compactos em formato JSON (FLANAGAN, 2020)."
    )
    p_body(
        "A biblioteca React.js, concebida pela Meta Platforms e mantida por uma comunidade global de desenvolvedores, consolidou-se como o "
        "padrão de fato na construção de interfaces reativas baseadas em componentes desacoplados. Seu motor de renderização baseia-se no conceito "
        "de Virtual DOM (VDOM): uma representação leve da árvore de elementos mantida na memória principal. Quando o estado da aplicação se altera "
        "— por exemplo, na filtragem de produtos por faixa de vencimento —, o algoritmo de reconciliação (Fiber) computa a diferença mínima "
        "(diffing) entre o estado anterior e o novo, atualizando exclusivamente os nós da interface que sofreram alteração real. Isso assegura "
        "uma experiência de usuário instantânea, com taxas de atualização de tela a 60 frames por segundo (fps), mesmo em computadores e "
        "dispositivos móveis de baixo poder computacional."
    )
    p_body(
        "Por sua vez, a linguagem TypeScript, desenvolvida pela Microsoft, introduz um sistema de tipagem estática opcional sobre a sintaxe do "
        "JavaScript ECMAScript moderno. No contexto do sistema ValiDate, a tipagem estática previne de forma determinística categorias inteiras "
        "de erros em tempo de compilação (compile-time errors), tais como referências a propriedades nulas ou indefinidas, inconsistências na "
        "manipulação de datas ISO 8601 e conversões indevidas de moedas e percentuais."
    )
    p_body(
        "Na camada de persistência e retaguarda, o paradigma Serverless viabilizado pelo Google Cloud Firestore proporciona um banco de dados NoSQL "
        "orientado a documentos de alta escalabilidade global. O Firestore oferece um motor nativo de sincronização em tempo real (Real-time Listeners) "
        "e, fundamentalmente para o varejo de pequeno porte, uma robusta camada de cache local persistente gerenciada via IndexedDB no navegador. "
        "Essa característica técnica assegura a operação ininterrupta do sistema (tolerância a falhas): mesmo durante quedas transitórias na "
        "conexão de internet — evento comum na rotina das periferias brasileiras —, os operadores conseguem cadastrar, consultar e atualizar os "
        "prazos de validade localmente. Assim que a conectividade é restabelecida, o mecanismo interno do Firestore realiza a mesclagem bidirecional "
        "assíncrona dos dados com o cluster em nuvem, garantindo integridade transacional sem intervenção manual."
    )

    h2("2.6 Acessibilidade Digital (WCAG/ARIA) e Eficiência Energética (TI Verde / Green IT)")
    p_body(
        "A maturidade de um sistema de informação moderno mede-se não apenas por sua precisão algorítmica, mas pela sua capacidade de ser operado "
        "por qualquer cidadão e por sua responsabilidade ecológica. O público operador do microvarejo abrange indivíduos com os mais diversos níveis "
        "de letramento digital, idades variadas e eventuais limitações físicas temporárias ou permanentes (baixa acuidade visual, daltonismo, "
        "dificuldades motoras finas)."
    )
    p_body(
        "Em conformidade com a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei Federal nº 13.146/2015) e com as diretrizes internacionais "
        "do Web Content Accessibility Guidelines (WCAG 2.1), fixadas pelo World Wide Web Consortium (W3C), as interfaces do sistema ValiDate "
        "foram projetadas observando os quatro princípios basilares: Perceptibilidade, Operabilidade, Compreensibilidade e Robustez."
    )
    p_body(
        "Nesse sentido, a codificação adota tags de HTML semântico suplementadas pelos atributos Accessible Rich Internet Applications (WAI-ARIA). "
        "Tabelas de listagem de estoque contam com cabeçalhos explicitamente associados via escopos (scope=\"col\"), formulários possuem conexões "
        "estritas entre rótulos e campos interativos (label htmlFor / input id), estados de erro de validação são anunciados dinamicamente para "
        "softwares leitores de tela por meio de regiões de alerta ativo (role=\"alert\", aria-live=\"assertive\"), e todos os fluxos operacionais são "
        "100% navegáveis exclusivamente mediante o uso do teclado, sem armadilhas de foco (focus traps)."
    )
    p_body(
        "Adicionalmente, o sistema incorpora os preceitos da Tecnologia da Informação Verde (Green IT). Dentre as estratégias adotadas, destaca-se "
        "a implementação de um Modo Escuro (Dark Mode) arquitetado nativamente com variáveis de design CSS e persistência de preferência do usuário. "
        "Em monitores e telas de dispositivos com tecnologia OLED, AMOLED e Mini-LED — cada vez mais predominantes nos terminais de ponto de venda "
        "e smartphones modernos —, a exibição de pixels pretos e tons escuros desativa individualmente os diodos emissores de luz orgânicos, gerando uma "
        "redução documentada de até 40% no consumo de energia elétrica do display em comparação com interfaces predominantemente brancas (MURUGESAN; GANGADHARAN, 2012). "
        "Além da conservação energética, o tema escuro reduz a fadiga ocular dos operadores que passam longas jornadas diárias expostos ao monitor do caixa."
    )

    h2("2.7 Gestão Visual e Metodologia Kanban Aplicada ao Controle de Gôndola no Varejo")
    p_body(
        "A gestão visual, originada nos princípios do Sistema Toyota de Produção (Lean Manufacturing), fundamenta-se na premissa de que a "
        "informação operacional crítica deve ser comunicada de maneira instantânea, inequívoca e autoexplicativa por meio de estímulos cromáticos "
        "e espaciais, sem demandar esforço de decodificação textual extensiva (LIKER, 2021). No contexto supermercadista e do varejo de proximidade, "
        "onde os colaboradores operam sob constante pressão de tempo e interrupções frequentes para atendimento de clientes, a sobrecarga cognitiva "
        "representa a principal causa de lapsos na fiscalização de produtos."
    )
    p_body(
        "Ao transpor os conceitos do Kanban para a gestão de perecíveis, o sistema ValiDate estabelece um código de cores universalmente associado "
        "ao nível de risco biológico e comercial: verde para produtos com ampla margem de segurança temporal (mais de 30 dias de vida útil); "
        "amarelo para mercadorias que ingressam na zona de atenção preventiva (16 a 30 dias); laranja para itens com proximidade moderada (8 a 15 dias); "
        "vermelho vivo para a faixa crítica com risco iminente de perda (1 a 7 dias); e vermelho escuro com destaque tipográfico para o estado "
        "vencido (dias menores ou iguais a zero). Essa hierarquia cromática funciona como um semáforo cognitivo: o operador identifica a urgência de uma "
        "ação em menos de 200 milissegundos de fixação ocular, eliminando a necessidade de ler e subtrair mentalmente as datas impressas nos rótulos."
    )

    h2("2.8 Logística Reversa, Descarte Sustentável e o Marco Legal da Doação de Alimentos (Lei nº 14.016/2020)")
    p_body(
        "O ciclo de vida das mercadorias perecíveis não se encerra na área de vendas. Quando um produto atinge a data limite de expiração "
        "sem ter sido adquirido pelo consumidor, aciona-se compulsoriamente a cadeia de descarte ou logística reversa. A Política Nacional de Resíduos "
        "Sólidos (Lei Federal nº 12.305/2010) impõe a fabricantes, distribuidores e comerciantes a responsabilidade compartilhada pelo ciclo de vida "
        "dos produtos, incentivando práticas que minimizem o envio de matéria orgânica a aterros sanitários."
    )
    p_body(
        "Em consonância com esse imperativo ecológico, o ordenamento jurídico brasileiro deu um passo histórico com a promulgação da Lei Federal "
        "nº 14.016, de 23 de junho de 2020, que autoriza e regulamenta a doação de alimentos e refeições excedentes próprios para o consumo humano por "
        "estabelecimentos comerciais, produtores e serviços de alimentação. O diploma legal estabelece que a doação pode ser realizada desde que os "
        "alimentos estejam dentro do prazo de validade, mantenham suas propriedades nutricionais e sensoriais preservadas e atendam às exigências de "
        "segurança sanitária. Nesse contexto, a janela de antecipação do ValiDate (faixas de 7 a 15 dias) não apenas viabiliza descontos comerciais, "
        "mas fornece o suporte informacional prévio necessário para que o comerciante estabeleça parcerias com entidades beneficentes e bancos de alimentos, "
        "destinando lotes excedentes à doação humanitária antes que se tornem impróprios para o consumo."
    )

    h2("2.9 Arquiteturas de Persistência: Teorema CAP e Bancos NoSQL Orientados a Documentos")
    p_body(
        "A seleção da tecnologia de banco de dados para sistemas de gestão de perecíveis deve equilibrar requisitos conflitantes de integridade "
        "transacional, disponibilidade operacional contínua e tolerância a falhas de comunicação de rede. Esse dilema é formalizado teoricamente "
        "pelo Teorema CAP (Consistência, Disponibilidade e Tolerância a Particionamento), postulado por Eric Brewer (2000). Segundo o teorema, "
        "nenhum sistema computacional distribuído em rede é capaz de garantir simultaneamente as três propriedades em sua plenitude, devendo o arquiteto "
        "priorizar duas delas de acordo com o domínio do problema."
    )
    p_body(
        "Em pequenos estabelecimentos varejistas, onde interrupções transitórias no sinal de internet de banda larga ou de dados móveis são rotineiras, "
        "um sistema estritamente consistente que bloqueie o funcionamento na ausência de rede (modelo CP) paralisaria a operação da loja, impedindo "
        "a conferência dos recebimentos. Por essa razão, a arquitetura do ValiDate orientou-se pelo modelo AP (Disponibilidade e Tolerância a Partições) "
        "suportado pelo Google Cloud Firestore com sincronização assíncrona. O sistema garante disponibilidade contínua de escrita e leitura localmente "
        "via IndexedDB e atinge consistência eventual (Eventual Consistency) no cluster em nuvem assim que a conectividade é restabelecida."
    )

    h2("2.10 Segurança da Informação e Conformidade com a LGPD (Lei nº 13.709/2018) no Pequeno Varejo")
    p_body(
        "Mesmo em sistemas voltados primariamente ao controle de estoque de mercadorias, a observância aos parâmetros de segurança da informação "
        "e privacidade de dados é mandatória no ambiente corporativo contemporâneo. A Lei Geral de Proteção de Dados Pessoais (LGPD - Lei Federal nº "
        "13.709/2018) estabelece princípios estritos de finalidade, necessidade, segurança e prevenção no tratamento de dados cadastrais."
    )
    p_body(
        "No sistema ValiDate, a arquitetura foi concebida sob o princípio do Privacy by Design e Minimização de Dados (Data Minimization). "
        "O sistema restringe o armazenamento de informações ao estritamente indispensável para o controle operacional de perecíveis (descrição do item, "
        "código, datas e quantidades), abstendo-se de coletar dados pessoais sensíveis ou informações desnecessárias de consumidores finais. As credenciais "
        "de acesso dos operadores são autenticadas por meio de tokens criptográficos padrão JSON Web Token (JWT) e canais seguros HTTPS com criptografia "
        "TLS 1.3 em trânsito, enquanto o armazenamento de segredos e credenciais de infraestrutura em nuvem obedece às melhores práticas de gestão de chaves."
    )
    print("Capítulo 2 carregado!")
