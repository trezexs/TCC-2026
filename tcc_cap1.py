# -*- coding: utf-8 -*-
"""
Capítulo 1: Introdução
Monografia TCC - Sistema ValiDate
"""

def add_capitulo_1(doc, p_body, p_citacao_longa, h1, h2, h3, add_figura, add_table_data):
    h1("1 INTRODUÇÃO")

    h2("1.1 Contextualização do Problema")
    p_body(
        "O setor supermercadista e o varejo alimentar de vizinhança desempenham um papel de primordial "
        "relevância na infraestrutura econômica e no abastecimento diário da sociedade brasileira. Composto "
        "majoritariamente por micro e pequenas empresas (MPEs), tais como mercearias, padarias, minimercados, "
        "hortifrutis e empórios locais, esse segmento caracteriza-se pela proximidade geográfica com o consumidor "
        "final, pela agilidade no atendimento de demandas cotidianas e por uma elevada capilaridade na geração "
        "de emprego e renda. Segundo dados consolidados pela Associação Brasileira de Supermercados (ABRAS, 2024), "
        "o varejo de alimentos movimenta centenas de bilhões de reais anualmente, representando uma parcela "
        "substancial do Produto Interno Bruto (PIB) nacional."
    )
    p_body(
        "Não obstante sua inquestionável força socioeconômica, o micro e pequeno varejo enfrenta desafios "
        "estruturais crônicos no tocante à gestão interna de estoques, com ênfase alarmante no gerenciamento de itens "
        "perecíveis. Diferentemente das grandes redes de hipermercados e grupos multinacionais — dotados de robustos "
        "sistemas integrados de gestão empresarial (Enterprise Resource Planning – ERP), centros de distribuição "
        "automatizados e equipes dedicadas à auditoria de inventário —, as microempresas operam historicamente "
        "sob restrições severas de capital de giro, escassez de recursos humanos e ausência quase absoluta de "
        "ferramentas tecnológicas adequadas ao seu porte econômico."
    )
    p_body(
        "Nesse ecossistema vulnerável, a rotina de controle dos prazos de validade das mercadorias ainda se apoia "
        "em práticas analógicas, informais e eminentemente empíricas. O uso de cadernos manuscritos, anotações em "
        "pranchetas de papel, etiquetas improvisadas nas prateleiras ou, no melhor dos cenários, planilhas "
        "eletrônicas isoladas e desatualizadas, configura a norma operacional vigente. Como consequência direta, "
        "o monitoramento da vida útil dos produtos depende quase exclusivamente da memória dos funcionários e de "
        "rondas visuais periódicas realizadas nas gôndolas — um processo moroso, extenuante e passível de falhas humanas "
        "sistemáticas. Quando um lote de mercadorias é finalmente identificado como impróprio para consumo, ele comumente "
        "já ultrapassou sua data de expiração, restando ao comerciante apenas o descarte físico compulsório e a perda "
        "integral do investimento realizado."
    )

    h2("1.2 Problematização")
    p_body(
        "A dependência crônica de processos manuais de conferência gera uma profunda defasagem informacional "
        "entre o estado real do estoque físico e o conhecimento disponível para o gestor do estabelecimento. "
        "No ambiente dinâmico do varejo, onde convivem centenas ou milhares de Unidades de Manutenção de Estoque "
        "(Stock Keeping Units – SKUs) com diferentes curvas de rotatividade e prazos de validade heterogêneos, a "
        "incapacidade de rastrear o ciclo de degradação temporal dos perecíveis condena a empresa a uma postura "
        "exclusivamente reativa."
    )
    p_body(
        "Sob a perspectiva financeira, o impacto dessa ineficiência corrói diretamente as margens de lucro líquido, "
        "que no pequeno varejo costumam situar-se entre modestos 2% e 5% do faturamento bruto. Conforme aponta o "
        "Relatório de Perdas da ABRAS (2024), o desperdício decorrente do vencimento de produtos nas prateleiras "
        "figura como uma das causas primárias da quebra operacional do setor. Para o pequeno comerciante, que não dispõe "
        "de folga financeira para absorver perdas sucessivas, o acúmulo de quebras por perecibilidade compromete a "
        "liquidez operacional, enfraquece o poder de negociação perante fornecedores e, no limite, eleva exponencialmente "
        "a taxa de mortalidade precoce do negócio."
    )
    p_body(
        "Adicionalmente, o descarte precoce e não planejado de alimentos configura um grave problema ético e "
        "socioambiental. No contexto dos Objetivos de Desenvolvimento Sustentável (ODS) pactuados pela Organização das "
        "Nações Unidas (ONU), especificamente a Meta 12.3 da Agenda 2030, os países comprometeram-se a reduzir pela metade "
        "o desperdício global de alimentos per capita no varejo e nas cadeias de suprimentos. Sob a ótica jurídica e sanitária, "
        "a manutenção inadvertida de produtos vencidos nas áreas de venda expõe o consumidor a riscos biológicos severos "
        "— tais como infecções e toxinfecções alimentares decorrentes da proliferação de microrganismos patogênicos —, "
        "além de sujeitar o comerciante a sanções administrativas severas, multas pesadas, interdição do estabelecimento e "
        "responsabilização criminal, em estrita observância à Lei Federal nº 8.078/1990 (Código de Defesa do Consumidor - CDC) "
        "e à Resolução RDC nº 216/2004 da Agência Nacional de Vigilância Sanitária (ANVISA)."
    )
    p_body(
        "Diante desse panorama crítico, emerge o problema nuclear desta investigação científica: "
        "De que maneira o desenvolvimento de uma solução tecnológica de monitoramento de validades, concebida sob "
        "a arquitetura de Single Page Application (SPA) e orientada pelo método First Expire, First Out (FEFO), pode "
        "mitigar as perdas financeiras e o desperdício de perecíveis no micro e pequeno varejo alimentar, contornando as "
        "barreiras de custo de licenciamento, complexidade operacional e instabilidade de infraestrutura?"
    )

    h2("1.3 Justificativa e Relevância da Pesquisa")
    p_body(
        "A relevância deste trabalho alicerça-se em dimensões acadêmicas, econômicas, sociais e operacionais interligadas. "
        "No âmbito acadêmico e científico da Ciência da Computação e dos Sistemas de Informação, a pesquisa explora a "
        "aplicação prática de conceitos modernos de engenharia de software — tais como aplicações web reativas ricas (Rich "
        "Internet Applications), persistência descentralizada em nuvem com sincronização assíncrona, tolerância a falhas "
        "de rede mediante caches locais transacionais e padrões estritos de sanitização e tipagem estática de dados. O projeto "
        "investiga como arquiteturas web contemporâneas podem ser calibradas para operar com excelência em hardware modesto "
        "e conexões instáveis, demonstrando a viabilidade de sistemas de alta robustez desprovidos de altos custos de manutenção."
    )
    p_body(
        "No prisma econômico, a criação de uma ferramenta acessível e sem barreiras de licenciamento financeiro "
        "permite democratizar o acesso à tecnologia da informação para milhares de microempreendedores individuais (MEIs) "
        "e gestores de pequenas empresas. O sistema viabiliza uma transformação paradigmática: a passagem de uma postura "
        "passiva e fatalista — na qual o comerciante apenas aceita o descarte como custo intrínseco do negócio — para uma "
        "gestão proativa baseada em janelas estratégicas de ação preventiva, com liquidação planejada e geração de fluxo de caixa."
    )
    p_citacao_longa(
        "O pequeno varejo de vizinhança é a viga mestra da segurança alimentar comunitária no Brasil. Conceder a esse gestor "
        "instrumentos computacionais intuitivos e de alta precisão temporal não significa apenas proteger o caixa de uma microempresa; "
        "significa preservar recursos naturais, combater o desperdício moralmente inaceitável de comida e salvaguardar a saúde da população.",
        "PRADO, 2025, p. 42"
    )
    p_body(
        "Sob o viés socioambiental, cada quilograma de alimento preservado representa a conservação de insumos produtivos "
        "fundamentais, tais como água doce, energia elétrica, terras férteis, combustíveis fósseis de transporte e emissões "
        "de gases de efeito estufa evitadas. Por fim, na esfera regulatória, o sistema atua como uma barreira preventiva contra "
        "infrações sanitárias, garantindo conformidade rigorosa com os parâmetros de qualidade exigidos pela ANVISA e pelos órgãos "
        "de defesa do consumidor."
    )

    h2("1.4 Objetivos da Pesquisa")
    p_body(
        "Com a finalidade de direcionar a investigação e delimitar o escopo de atuação do projeto, definiram-se "
        "um objetivo geral e seus respectivos objetivos específicos desdobrados."
    )
    h3("1.4.1 Objetivo Geral")
    p_body(
        "Desenvolver, implementar e avaliar experimentalmente um sistema de informação web denominado ValiDate, "
        "estruturado sob a arquitetura de Single Page Application (SPA) e fundamentado no método logístico FEFO (First Expire, "
        "First Out), destinado ao monitoramento inteligente de prazos de validade e à mitigação de quebras operacionais por "
        "perecibilidade no micro e pequeno varejo alimentar."
    )
    h3("1.4.2 Objetivos Específicos")
    p_body("Para a consecução plena do objetivo geral, estabeleceram-se os seguintes objetivos específicos:")
    p_body("a) Mapear a dinâmica operacional, as rotinas de conferência de estoque e as principais fragilidades de gestão em micro e pequenos estabelecimentos varejistas de alimentos;", indent=True)
    p_body("b) Analisar os requisitos funcionais, não funcionais e os marcos regulatórios sanitários vigentes no ordenamento jurídico brasileiro (CDC e RDC nº 216/2004 da ANVISA) aplicáveis à perecibilidade;", indent=True)
    p_body("c) Projetar e arquitetar o sistema ValiDate, empregando React.js, TypeScript e Tailwind CSS na camada cliente, integrado a uma infraestrutura de nuvem Serverless via Google Cloud Firestore, com suporte a persistência offline multiabas via IndexedDB;", indent=True)
    p_body("d) Desenvolver um algoritmo de classificação cronológica de criticidade por faixas temporais (Normal, Atenção, Próximo, Crítico e Vencido), associado a um mecanismo dinâmico de sugestão de descontos progressivos (10%, 20% e 30%) exclusivo para produtos válidos, bloqueando terminantemente qualquer desconto para itens vencidos;", indent=True)
    p_body("e) Implementar práticas modernas de acessibilidade universal (WCAG e ARIA), sanitização rigorosa de entradas de formulário com schema Zod e modo escuro nativo (TI Verde) para economia de energia;", indent=True)
    p_body("f) Validar o sistema por meio de uma bateria exaustiva de testes de software, englobando testes de usabilidade, ensaios de caixa-branca, testes funcionais de caixa-preta, testes de carga client-side e suíte de testes unitários automatizados com Vitest, analisando a confirmação da hipótese de pesquisa.", indent=True)

    h2("1.5 Hipótese de Pesquisa")
    p_body(
        "A presente monografia orienta-se pela seguinte hipótese científica formalmente delineada:"
    )
    p_citacao_longa(
        "A substituição dos métodos analógicos de controle de estoque por um sistema web reativo fundamentado no método FEFO "
        "— provido de categorização cronológica visual automatizada, emissão de alertas antecipados e cálculo de descontos progressivos "
        "em uma janela temporal entre 7 e 30 dias de antecedência ao vencimento — viabiliza a liquidação planejada das mercadorias próximas "
        "da expiração, reduzindo a quebra financeira por descarte e impedindo a permanência irregular de produtos vencidos nas áreas de "
        "venda do micro e pequeno varejo.",
        "HIPÓTESE DA PESQUISA, 2026"
    )
    p_body(
        "Pressupõe-se que a antecipação algorítmica da informação confere ao varejista o tempo de reação necessário "
        "para aplicar estratégias mercadológicas dinâmicas (rebaixa de preços, promoções relâmpago, realocação em pontas de gôndola), "
        "transformando um potencial prejuízo total em recuperação líquida do custo de aquisição do produto."
    )

    h2("1.6 Metodologia Científica e Técnica")
    p_body(
        "A condução deste trabalho pauta-se no método científico aplicado, com abordagem predominantemente qualitativa "
        "e elementos quantitativos de validação experimental. No tocante aos seus objetivos, a pesquisa classifica-se como "
        "exploratória, descritiva e explicativa (GIL, 2019; PRODANOV; FREITAS, 2013). O percurso metodológico dividiu-se em quatro fases articuladas:"
    )
    p_body(
        "1. Fase de Levantamento Bibliográfico e Documental: Revisão aprofundada da literatura especializada nas áreas de gestão de "
        "operações e cadeias de suprimentos (BALLOU, 2006; CHOPRA; MEINDL, 2011; BOWERSOX et al., 2014), sustentabilidade alimentar "
        "(FAO, 2023; ABRAS, 2024), marcos legais e sanitários brasileiros (BRASIL, 1990; ANVISA, 2004) e engenharia de software "
        "moderna (PRESSMAN; MAXIM, 2016; SOMMERVILLE, 2019)."
    )
    p_body(
        "2. Fase de Engenharia de Requisitos e Modelagem: Identificação e catalogação sistemática de requisitos funcionais e não funcionais, "
        "construção de diagramas orientados à Unified Modeling Language (UML) — incluindo Casos de Uso, Diagrama de Atividades do Gestor, "
        "Diagrama de Classes de Domínio e Diagramas de Sequência —, bem como modelagem formal da máquina de estados do ciclo de vida dos produtos."
    )
    p_body(
        "3. Fase de Implementação e Desenvolvimento Tecnológico: Construção da aplicação sob os princípios ágeis de prototipagem incremental. "
        "Adoção de stack tecnológica moderna e padronizada no ecossistema web: React.js (v18), TypeScript com tipagem estática rigorosa, Tailwind CSS "
        "com arquitetura utility-first, validação de formulários reativos com React Hook Form e Zod, roteamento modular com Code Splitting (React.lazy), "
        "e camada de dados persistente no Google Cloud Firestore com suporte a cache local IndexedDB e chaveamento multiabas."
    )
    p_body(
        "4. Fase de Testes, Validação Experimental e Análise Crítica: Submissão do protótipo a ensaios controlados de laboratório e campo, "
        "abrangendo testes de usabilidade com perfis de usuários do varejo, análise de complexidade ciclomática e testes de caminho básico (caixa-branca), "
        "particionamento em classes de equivalência e análise de valor limite (caixa-preta), ensaios de estresse com volume massivo de 5.000 itens "
        "na memória client-side, e desenvolvimento de uma suíte de testes unitários automatizados com Vitest, assegurando 100% de aprovação técnica."
    )

    h2("1.7 Estrutura da Monografia")
    p_body(
        "Para proporcionar uma leitura estruturada, coerente e formal, este trabalho está organizado em seis capítulos principais:"
    )
    p_body(
        "O Capítulo 1 (Introdução) apresenta a contextualização do tema, a delimitação da problemática, a justificativa e relevância socioeconômica, "
        "os objetivos geral e específicos, a hipótese formulada e a metodologia de desenvolvimento adotada."
    )
    p_body(
        "O Capítulo 2 (Referencial Teórico) estabelece os alicerces conceituais da pesquisa, dissecando as especificidades do micro e pequeno varejo, "
        "os modelos clássicos e avançados de gestão de estoques (com destaque para o método FEFO), os impactos econômicos e ecológicos do desperdício, "
        "as exigências regulatórias da ANVISA e do CDC, e as tecnologias de desenvolvimento web, acessibilidade e TI Verde."
    )
    p_body(
        "O Capítulo 3 (Trabalhos Relacionados e Estado da Arte) efetua uma análise crítica comparativa entre os principais softwares comerciais do mercado, "
        "revisa a literatura acadêmica recente e evidencia a lacuna de pesquisa preenchida pelo projeto ValiDate."
    )
    p_body(
        "O Capítulo 4 (Projeto e Engenharia do Sistema ValiDate) detalha a concepção arquitetural da solução, os fluxos operacionais, a especificação formal "
        "dos requisitos, os diagramas UML, a máquina de estados que governa a resolução sanitária de vencidos, a estrutura de coleções no Firestore e as "
        "estratégias de tolerância a falhas offline."
    )
    p_body(
        "O Capítulo 5 (Testes, Validação Experimental e Análise de Resultados) documenta minuciosamente a execução de todos os testes funcionais, estruturais "
        "e automatizados, apresentando os casos de teste CT-01 a CT-05 com suas respectivas evidências visuais e a análise crítica da validação da hipótese."
    )
    p_body(
        "Por fim, o Capítulo 6 (Considerações Finais e Conclusão) sintetiza as conclusões da investigação sob uma perspectiva reflexiva e gerencial — sem "
        "recorrer a códigos computacionais complexos —, demonstrando a eficácia do sistema, suas contribuições econômicas e socioambientais, as limitações "
        "do estudo e os rumos recomendados para investigações futuras."
    )

    h2("1.8 Delimitação do Escopo e Contexto da Investigação")
    p_body(
        "Para conferir rigor metodológico e clareza aos limites operacionais da pesquisa, faz-se indispensável definir os contornos que "
        "delimitam a presente investigação. O escopo empírico concentra-se primordialmente no micro e pequeno varejo alimentar independente "
        "— abrangendo minimercados de vizinhança, mercearias de bairro, padarias com seção de conveniência, açougues e pequenos empórios —, "
        "excluindo do foco direto grandes redes supermercadistas e cooperativas centrais de distribuição, cujas rotinas logísticas contam com "
        "sistemas próprios integrados e centros de distribuição automatizados com tecnologias de Radio Frequency Identification (RFID)."
    )
    p_body(
        "No tocante às classes de mercadorias monitoradas, o projeto prioriza os produtos perecíveis industrializados e pré-embalados com "
        "data de validade expressa e estipulada pelo fabricante de origem (tais como laticínios, queijos, iogurtes, carnes resfriadas em bandejas, "
        "embutidos fatiados, massas frescas, pães de forma, refrigerantes, sucos pasteurizados e sobremesas prontas). Alimentos in natura vendidos a "
        "granel (hortaliças, legumes e frutas não embaladas), embora perecíveis, possuem dinâmicas de deterioração físico-química reguladas "
        "por inspeção qualitativa sensorial de frescor (grau de maturação visual), não se enquadrando na lógica estrita de carimbo de validade em dias."
    )
    p_body(
        "Sob a perspectiva tecnológica e de infraestrutura, a delimitação orienta-se pela premissa de máxima acessibilidade: a aplicação é desenhada "
        "para rodar em qualquer navegador web padrão (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari) sobre sistemas operacionais Windows, "
        "Linux, macOS ou Android, sem demandar instalação de softwares proprietários ou servidores locais dedicados. O modelo foi dimensionado "
        "para atender com excelência a estoques operacionais de até 10.000 SKUs ativos por estabelecimento, patamar que abarca com ampla margem a "
        "quase totalidade dos pequenos comércios do território nacional."
    )
    print("Capítulo 1 carregado!")
