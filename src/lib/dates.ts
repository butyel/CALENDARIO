import { DateEntry } from "./types";
import { extraSegmentData } from "./extra-segment-data";

export const dates: DateEntry[] = [
  {
    id: "ano-novo-2026",
    title: "Ano Novo",
    slug: "ano-novo",
    month: 1,
    day: 1,
    type: ["feriado", "comemorativa"],
    description:
      "Celebração da chegada do novo ano com promessas e renovação.",
    fullDescription:
      "O Ano Novo é uma das datas comemoradas em todo o mundo. No Brasil, é feriado nacional e uma oportunidade para empresas de todos os segmentos criarem campanhas de renovação, promoções de início de ano e conteúdos motivacionais.",
    keywords: [
      "ano novo",
      "2026",
      "renovação",
      "propósitos",
      "feliz ano novo",
      "feriado",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      "pet-shop": {
        score: 90,
        reason:
          "Dono de pet quer tudo novo para o bichinho no início do ano.",
        instagramIdea:
          "Reel: '5 resoluções de ano novo para o seu pet' + promoção de kit higiene completo",
        gbpIdea:
          "Post: 'Comece o ano cuidando do seu pet — agende a tosa e higienização com desconto especial'",
        storyIdea:
          "Enquete: 'Qual a resolução do seu pet pra 2026?' com opções engraçadas",
        blogIdea:
          "Artigo: 'Guia completo de cuidados com pets para o novo ano'",
        campaignIdea:
          "Campanha 'Ano Novo Pet' com kit completo de banho, tosa e vacinas com 20% OFF",
      },
      restaurante: {
        score: 85,
        reason:
          "Restaurantes lotam nos fins de ano e oferecem menus especiais para réveillon.",
        instagramIdea:
          "Carrossel: 'Monte seu menu de Réveillon conosco' com imagens dos pratos",
        gbpIdea:
          "Post: 'Reserve sua mesa para o Réveillon! Cardápio especial comeca às 20h'",
        storyIdea:
          "Countdown: 'Faltam X dias para o melhor Réveillon da cidade'",
        blogIdea:
          "Artigo: 'Dicas para um Réveillon gastronômico inesquecível'",
        campaignIdea:
          "Campanha 'Réveillon Gourmet' com reserva antecipada e brinde para os primeiros clientes",
      },
      barbearia: {
        score: 70,
        reason:
          "Homens buscam aparência renovada para começar o ano bem.",
        instagramIdea:
          "Reel: 'Transformação completa para o Ano Novo — antes e depois'",
        gbpIdea:
          "Post: 'Reserve seu horário especial de fim de ano e comece 2026 Arrasando!'",
        storyIdea:
          "Enquete: 'Corte novo ou modelar a barba? Como você vai entrar no ano novo?'",
        blogIdea:
          "Artigo: 'Tendências de cortes masculinos para 2026'",
        campaignIdea:
          "Campanha 'Comece o Ano Novo Arrasando' com combo corte + barba + hidratação",
      },
      dentista: {
        score: 65,
        reason:
          "Promessas de cuidar da saúde incluem visitas ao dentista.",
        instagramIdea:
          "Post: 'Ano novo, sorriso novo! Comece 2026 com os dentes impecáveis'",
        gbpIdea:
          "Post: 'Agende sua limpeza de início de ano — inaugure 2026 com um sorriso brilhante'",
        storyIdea:
          "Quiz: 'Quantas vezes você foi ao dentista em 2025?'",
        blogIdea:
          "Artigo: 'Por que a limpeza dental de início de ano é essencial'",
        campaignIdea:
          "Campanha 'Sorriso Novo' com avaliação gratuita e desconto no clareamento",
      },
      construcao: {
        score: 60,
        reason:
          "Início de ano é planejamento de obras e reformas.",
        instagramIdea:
          "Carrossel: 'Planejando sua obra em 2026? Confira as etapas essenciais'",
        gbpIdea:
          "Post: 'Comece o ano planejando sua obra. Orçamento sem compromisso!'",
        storyIdea:
          "Caixinha: 'Quer fazer obra em 2026? Me conta seus planos!'",
        blogIdea:
          "Artigo: 'Checklist completo para planejar sua construção em 2026'",
        campaignIdea:
          "Campanha 'Ano Novo, Obra Nova' com orçamento gratuito e prazo garantido",
      },
    },
    planning: {
      planningStart: "12-01",
      publishingStart: "12-15",
      intensificationStart: "12-26",
    },
  },
  {
    id: "dia-do-consumidor-2026",
    title: "Dia do Consumidor",
    slug: "dia-do-consumidor",
    month: 3,
    day: 15,
    type: ["comercial", "comemorativa"],
    description: "Data que celebra os direitos do consumidor brasileiro.",
    fullDescription:
      "Instituído em 1984, o Dia do Consumidor é uma data importante para empresas que desejam reforçar a confiança com seus clientes. É uma ótima oportunidade para campanhas de fidelização, promoções especiais e conteúdo educativo sobre direitos do consumidor.",
    keywords: [
      "dia do consumidor",
      "direitos",
      "consumidor",
      "15 de março",
      "proteção",
      "CDC",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      oficina: {
        score: 90,
        reason:
          "Oficinas que demonstram transparência e respeito ao consumidor ganham confiança.",
        instagramIdea:
          "Carrossel: 'Seus direitos ao levar o carro à oficina — tudo que você precisa saber'",
        gbpIdea:
          "Post: 'Transparência total! Conheça nossos procedimentos e tenha confiança no serviço'",
        storyIdea:
          "Quiz: 'Você sabia? Direitos do consumidor na oficina mecânica'",
        blogIdea:
          "Artigo: 'Guia do consumidor: seus direitos ao levar o carro ao mecânico'",
        campaignIdea:
          "Campanha 'Oficina Transparente' com orçamento detalhado e garantia por escrito em todos os serviços",
      },
      construcao: {
        score: 85,
        reason:
          "Construção civil tem histórico de reclamações — demonstrar ética é diferencial competitivo.",
        instagramIdea:
          "Post: 'Como escolher uma construtora confiável? Dicas para não cair em golpes'",
        gbpIdea:
          "Post: 'Nosso compromisso: contrato claro, prazo justo e qualidade garantida'",
        storyIdea:
          "Enquete: 'O que mais te preocupa em uma obra? Atraso, qualidade ou preço?'",
        blogIdea:
          "Artigo: 'Direitos do consumidor na construção civil: o que a lei garante'",
        campaignIdea:
          "Campanha 'Obra com Garantia' com contrato transparente e assistência pós-obra",
      },
      dentista: {
        score: 80,
        reason:
          "Clínicas dentárias que mostram transparência no tratamento conquistam mais pacientes.",
        instagramIdea:
          "Reel: 'Perguntas que você DEVE fazer ao seu dentista antes de qualquer tratamento'",
        gbpIdea:
          "Post: 'Sua saúde bucal em primeiro lugar! Conheça nossos protocolos de qualidade'",
        storyIdea:
          "Caixinha: 'Já sentiu falta de informações sobre seu tratamento? Me conte!'",
        blogIdea:
          "Artigo: 'Direitos do paciente no consultório odontológico'",
        campaignIdea:
          "Campanha 'Odontologia Transparente' com orçamento detalhado e plano de tratamento claro",
      },
      restaurante: {
        score: 75,
        reason:
          "Restaurantes que demonstram qualidade e higiène conquistam fidelidade.",
        instagramIdea:
          "Carrossel: 'Por trás da cozinha: como garantimos a qualidade do que você come'",
        gbpIdea:
          "Post: 'Qualidade e higiène em primeiro lugar! Venha conferir nossa cozinha'",
        storyIdea:
          "Tour virtual pela cozinha mostrando procedimentos de higiene",
        blogIdea:
          "Artigo: 'O que você tem direito de esperar de um restaurante'",
        campaignIdea:
          "Campanha 'Mesa Transparente' com visitas guiadas à cozinha e pratos demonstrativos",
      },
      "pet-shop": {
        score: 70,
        reason:
          "Pet shops que provam a qualidade dos produtos ganham confiança dos tutores.",
        instagramIdea:
          "Post: 'Como identificar produtos de qualidade para o seu pet — dicas do nosso especialista'",
        gbpIdea:
          "Post: 'Produtos certificados e equipe qualificada — seu pet merece o melhor'",
        storyIdea:
          "Enquete: 'O que mais importa na hora de comprar ração? Preço, marca ou qualidade?'",
        blogIdea:
          "Artigo: 'Direitos do tutor: o que a lei garante na compra de produtos pet'",
        campaignIdea:
          "Campanha 'Pet de Verdade' com garantia de qualidade em todos os produtos",
      },
    },
  },
  {
    id: "dia-do-trabalho-2026",
    title: "Dia do Trabalho",
    slug: "dia-do-trabalho",
    month: 5,
    day: 1,
    type: ["feriado", "comemorativa"],
    description: "Feriado que homenageia todos os trabalhadores brasileiros.",
    fullDescription:
      "O Dia do Trabalho, também conhecido como Dia do Operário, é feriado nacional no Brasil. É uma oportunidade para empresas valorizarem seus funcionários e gerarem conteúdo sobre a importância do trabalho digno.",
    keywords: [
      "dia do trabalho",
      "1 de maio",
      "trabalhador",
      "feriado",
      "operário",
      "clt",
    ],
    channels: ["instagram", "google-business", "blog"],
    segments: {
      advocacia: {
        score: 95,
        reason:
          "Advocacia trabalhista é um dos maiores nichos — advogados podem criar conteúdo sobre direitos trabalhistas.",
        instagramIdea:
          "Carrossel: '10 direitos trabalhistas que muita gente não conhece'",
        gbpIdea:
          "Post: 'Problemas no trabalho? Conheça seus direitos! Atendimento especializado'",
        storyIdea:
          "Caixinha: 'Qual seu maior problema no trabalho? Me pergunte sobre seus direitos!'",
        blogIdea:
          "Artigo: 'Guia completo dos direitos trabalhistas em 2026'",
        campaignIdea:
          "Campanha 'Conheça Seus Direitos' com consultoria gratuita para trabalhadores",
      },
      oficina: {
        score: 75,
        reason:
          "Oportunidade de valorizar a equipe e mostrar o profissionalismo do serviço.",
        instagramIdea:
          "Post: 'Homenageando nossa equipe — conheça os profissionais que cuidam do seu carro'",
        gbpIdea:
          "Post: 'Nossa equipe de especialistas está pronta para atender você!'",
        storyIdea:
          "Bastidores mostrando a rotina dos mecânicos da oficina",
        blogIdea:
          "Artigo: 'A importância do profissional qualificado na manutenção automotiva'",
        campaignIdea:
          "Campanha 'Dia do Mecânico' com desconto especial nos serviços",
      },
      construcao: {
        score: 70,
        reason:
          "Homenagear a equipe de obra fortalece o vínculo com clientes e parceiros.",
        instagramIdea:
          "Reel: 'Dezembro? Não, Maio! Homenageando nossos pedreiros e mestres de obra'",
        gbpIdea:
          "Post: 'Equipe qualificada e comprometida — construa com quem entende!'",
        storyIdea:
          "Carrossel com fotos dos profissionais da obra com suas histórias",
        blogIdea:
          "Artigo: 'A evolução dos profissionais da construção civil no Brasil'",
        campaignIdea:
          "Campanha 'Construído com Orgulho' com descritivo dos profissionais envolvidos em cada obra",
      },
      barbearia: {
        score: 60,
        reason:
          "Barbeiros e profissionais de beleza merecem reconhecimento neste dia.",
        instagramIdea:
          "Post: 'Homenageando o verdadeiro artista da navalha — nosso barbeiro!'",
        gbpIdea:
          "Post: 'Profissionais apaixonados pelo que fazem. Venha conhecer nossa equipe!'",
        storyIdea:
          "Entrevista rápida com o barbeiro: 'O que eu mais gosto no meu trabalho'",
        blogIdea:
          "Artigo: 'A história dos barbeiros: profissão de tradição e arte'",
        campaignIdea:
          "Campanha 'Dia do Barbeiro' com desconto especial e kit de cuidados masculinos",
      },
    },
  },
  {
    id: "dia-das-maes-2026",
    title: "Dia das Mães",
    slug: "dia-das-maes",
    month: 5,
    day: 10,
    type: ["comemorativa", "comercial"],
    description: "Homenageamos todas as mães com amor e carinho.",
    fullDescription:
      "O Dia das Mães é uma das datas comerciais mais importantes do Brasil. É uma oportunidade para empresas de todos os segmentos criarem campanhas especiais, promoções e conteúdos emocionais que conectam com o público.",
    keywords: [
      "dia das mães",
      "mãe",
      "mamãe",
      "10 de maio",
      "presente",
      "família",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp", "email"],
    segments: {
      restaurante: {
        score: 95,
        reason:
          "Restaurantes lotam no Dia das Mães — é o maior dia de movimento após o Natal.",
        instagramIdea:
          "Reel: 'Surpreenda sua mãe com um almoço especial. Reserve já sua mesa!'",
        gbpIdea:
          "Post: 'Cardápio especial de Dia das Mães — Reserve sua mesa e faça a mamãe feliz!'",
        storyIdea:
          "Countdown: 'Faltam X dias! Já reservou sua mesa para comemorar a mamãe?'",
        blogIdea:
          "Artigo: 'Os melhores restaurantes da cidade para comemorar o Dia das Mães'",
        campaignIdea:
          "Campanha 'Mamãe Merece o Melhor' com menu especial, decoração temática e brinde para todas as mães",
      },
      "pet-shop": {
        score: 90,
        reason:
          "Mães de pet comemoram intensamente — é a oportunidade perfeita para promoções.",
        instagramIdea:
          "Carrossel: 'Presentes perfeitos para a mãe do seu pet' com produtos selecionados",
        gbpIdea:
          "Post: 'A mamãe do pet merece um presentinho! Kit especial Dia das Mães com desconto'",
        storyIdea:
          "Enquete: 'O que você vai dar para a mamãe do seu pet?' com produtos em destaque",
        blogIdea:
          "Artigo: 'Ideias de presentes para mães de pets em 2026'",
        campaignIdea:
          "Campanha 'Dia das Mães Pet' com kit presente, package de banho e tosa com tema especial",
      },
      dentista: {
        score: 85,
        reason:
          "Sorriso da mamãe é símbolo de amor — clínicas podem criar campanhas emocionais.",
        instagramIdea:
          "Post: 'A mamae merece um sorriso novo! Agende a avaliação e surpreenda'",
        gbpIdea:
          "Post: 'Presenteie a mamãe com um sorriso mais bonito! Pacote especial Dia das Mães'",
        storyIdea:
          "Depoimento: 'Paciente que fez clareamento para o Dia das Mães'",
        blogIdea:
          "Artigo: '5 cuidados dentais que toda mãe merece ter'",
        campaignIdea:
          "Campanha 'Sorriso de Mãe' com avaliação gratuita e desconto em estética dental",
      },
      barbearia: {
        score: 70,
        reason:
          "Filhos buscam presentear pais — combo de serviços pode funcionar bem.",
        instagramIdea:
          "Post: 'Presenteie o pai da sua criança com um combo especial de Dia das Mães'",
        gbpIdea:
          "Post: 'Combo Dia das Mães para os pais que também cuidam da casa!'",
        storyIdea:
          "Enquete: 'E se o presente da mamãe fosse um combo para o papai?'",
        blogIdea:
          "Artigo: 'Presentes criativos para o Dia das Mães que não são clichês'",
        campaignIdea:
          "Campanha 'Presente Duplo' com combo barba + corte para o pai como presente da mamãe",
      },
      construcao: {
        score: 55,
        reason:
          "Construção pode criar conteúdo emocional sobre 'lar da mãe'.",
        instagramIdea:
          "Post: 'O lar que a mamãe merece — projetos que transformam vidas'",
        gbpIdea:
          "Post: 'Transforme o lar da sua mãe. Orçamento especial para reformas!'",
        storyIdea:
          "Caixinha: 'Que tal reformar o quarto da mamãe? Me conte sua ideia!'",
        blogIdea:
          "Artigo: 'Reformas para presentear a mamãe em 2026'",
        campaignIdea:
          "Campanha 'Lar de Mãe' com projeto especial para quartos e áreas de convivência",
      },
    },
    planning: {
      planningStart: "03-15",
      publishingStart: "04-15",
      intensificationStart: "05-01",
    },
  },
  {
    id: "dia-nacional-pet-2026",
    title: "Dia Nacional do Pet",
    slug: "dia-nacional-pet",
    month: 5,
    day: 11,
    type: ["comemorativa", "comercial"],
    description: "Celebração dos animais de estimação e seus tutores.",
    fullDescription:
      "O Dia Nacional do Pet é uma data importante para o mercado pet brasileiro. É uma oportunidade para pet shops, veterinários e profissionais do segmento criarem campanhas especiais e conteúdos sobre o bem-estar animal.",
    keywords: [
      "dia nacional do pet",
      "pet",
      "animal",
      "cachorro",
      "gato",
      "tutor",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      "pet-shop": {
        score: 100,
        reason:
          "É o dia mais importante do segmento pet — impossível perder essa oportunidade.",
        instagramIdea:
          "Reel: 'Top 5 produtos para dar ao seu pet no Dia Nacional do Pet' + live com especialista",
        gbpIdea:
          "Post: 'FELIZ DIA NACIONAL DO PET! Promoções imperdíveis o dia todo!'",
        storyIdea:
          "Cobertura ao vivo comunidade: fotos dos clientes com seus pets + sorteios",
        blogIdea:
          "Artigo: 'Guia completo de presentes para o Dia Nacional do Pet 2026'",
        campaignIdea:
          "Campanha 'Amor Pet' com 30% OFF em toda a loja, kit presente e concurso de fotos com prêmios",
      },
      dentista: {
        score: 30,
        reason:
          "Relação muito distante com o segmento — pode criar conteúdo apenas para engajamento geral.",
        instagramIdea:
          "Post leve: 'E se os pets tivessem dentistas? Brincadeira do Dia Nacional do Pet!'",
        gbpIdea: "",
        storyIdea:
          "Meme: 'Quando o pet precisa mais de um dentista do que você'",
        blogIdea: "",
        campaignIdea: "",
      },
      barbearia: {
        score: 35,
        reason:
          "Alguns estúdios oferecem serviços de tosa — pode explorar o nicho.",
        instagramIdea:
          "Post: 'Cuidar do pet também é arte! Conheça nossos serviços de tosa'",
        gbpIdea:
          "Post: 'Seu pet merece um visual novo! Tosa e banho com especialistas'",
        storyIdea:
          "Enquete: 'Você leva seu pet para tosa? Em que lugar?'",
        blogIdea: "",
        campaignIdea: "",
      },
      restaurante: {
        score: 25,
        reason:
          "Alguns restaurantes pet-friendly podem criar promoções temáticas.",
        instagramIdea:
          "Post: 'Pet-friendly aqui! Seu pet é bem-vindo no nosso restaurante'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "dia-mundial-meio-ambiente-2026",
    title: "Dia Mundial do Meio Ambiente",
    slug: "dia-mundial-meio-ambiente",
    month: 6,
    day: 5,
    type: ["conscientizacao", "comemorativa"],
    description: "Data internacional de conscientização ambiental.",
    fullDescription:
      "Celebrado em 5 de junho, o Dia Mundial do Meio Ambiente é uma oportunidade para empresas demonstrarem compromisso ambiental e criarem conteúdo sobre sustentabilidade.",
    keywords: [
      "meio ambiente",
      "sustentabilidade",
      "5 de junho",
      "ecologia",
      "planeta",
    ],
    channels: ["instagram", "google-business", "blog"],
    segments: {
      construcao: {
        score: 90,
        reason:
          "Construção sustentável é tendência — empresas podem mostrar práticas eco-friendly.",
        instagramIdea:
          "Carrossel: '5 práticas sustentáveis na construção civil que você precisa conhecer'",
        gbpIdea:
          "Post: 'Construção sustentável é nosso compromisso! Materiais ecológicos e processos limpos'",
        storyIdea:
          "Tour: 'Conheça nossas obras sustentáveis — materiais reciclados e energia solar'",
        blogIdea:
          "Artigo: 'Como a construção civil pode ajudar o meio ambiente em 2026'",
        campaignIdea:
          "Campanha 'Construção Verde' com projetos certificados LEED e materiais sustentáveis",
      },
      "pet-shop": {
        score: 60,
        reason:
          "Pets geram resíduos — pet shops podem promover conscientização sobre descarte correto.",
        instagramIdea:
          "Post: 'Descarte correto de resíduos pet: como cuidar do planeta e do seu bichinho'",
        gbpIdea:
          "Post: 'Produtos sustentáveis para o seu pet — cuidamos do planeta juntos!'",
        storyIdea:
          "Enquete: 'Você descarta corretamente as embalagens de ração do seu pet?'",
        blogIdea:
          "Artigo: 'Dicas sustentáveis para tutores de pets'",
        campaignIdea:
          "Campanha 'Pet Verde' com programa de descarte de embalagens e produtos biodegradáveis",
      },
      restaurante: {
        score: 75,
        reason:
          "Restaurantes podem destacar práticas de redução de desperdício e sustentabilidade.",
        instagramIdea:
          "Reel: 'Do campo ao prato: como nosso restaurante reduz o desperdício'",
        gbpIdea:
          "Post: 'Restaurante sustentável! Ingredientes locais e embalagens biodegradáveis'",
        storyIdea:
          "Bastidores: 'Nosso processo de compostagem e redução de desperdício'",
        blogIdea:
          "Artigo: 'Restaurantes sustentáveis: como começar a reduzir o impacto ambiental'",
        campaignIdea:
          "Campanha 'Mesa Verde' com certificação de práticas sustentáveis e cardápio de ingredientes orgânicos",
      },
      oficina: {
        score: 50,
        reason:
          "Oficinas podem promover descarte correto de óleo e peças usadas.",
        instagramIdea:
          "Post: 'Descarte correto do óleo de motor: por que isso é tão importante?'",
        gbpIdea:
          "Post: 'Manutenção sustentável: descarte correto de óleo e filtros usados'",
        storyIdea:
          "Enquete: 'Você sabe onde descartar o óleo de motor usado?'",
        blogIdea:
          "Artigo: 'Guia de descarte de resíduos automotivos para o consumidor consciente'",
        campaignIdea:
          "Campanha 'Oficina Verde' com coleta de óleo usado e descarte responsável",
      },
    },
  },
  {
    id: "dia-comercio-2026",
    title: "Dia do Comércio",
    slug: "dia-do-comercio",
    month: 6,
    day: 15,
    type: ["profissional", "comemorativa"],
    description: "Homenagem ao setor comercial brasileiro.",
    fullDescription:
      "O Dia do Comércio é uma data para valorizar os profissionais do comércio em geral. É uma oportunidade para empresas de varejo e serviços celebrarem sua atuação no mercado.",
    keywords: [
      "dia do comércio",
      "comércio",
      "varejo",
      "empresário",
      "lojista",
    ],
    channels: ["instagram", "google-business", "blog"],
    segments: {
      "pet-shop": {
        score: 85,
        reason:
          "Pet shops são o próprio comércio — é a chance de valorizar a categoria.",
        instagramIdea:
          "Post: 'Pet shop também é comércio! Valorizando nossa equipe e nosso trabalho'",
        gbpIdea:
          "Post: 'Comércio que acolhe! Venha conhecer nossa loja e equipe dedicada'",
        storyIdea:
          "Entrevista: 'Conheça a história da nossa pet shop e nossa paixão pelo comércio'",
        blogIdea:
          "Artigo: 'O crescimento do comércio pet no Brasil em 2026'",
        campaignIdea:
          "Campanha 'Dia do Comércio Pet' com promoções especiais e desconto para compras no dia",
      },
      barbearia: {
        score: 80,
        reason:
          "Barbearias são empreendimentos comerciais que podem se destacar neste dia.",
        instagramIdea:
          "Post: 'Barbearia é comércio, arte e paixão! Feliz dia a todos os barbeiros!'",
        gbpIdea:
          "Post: 'Comércio com tradição! Nossa barbearia há X anos servindo a comunidade'",
        storyIdea:
          "Timeline: 'A evolução da nossa barbearia ao longo dos anos'",
        blogIdea:
          "Artigo: 'A barbearia moderna: tradição e inovação no comércio'",
        campaignIdea:
          "Campanha 'Barbearia Comunidade' com desconto especial e evento aberto ao público",
      },
      restaurante: {
        score: 75,
        reason:
          "Restaurantes são parte fundamental do comércio brasileiro.",
        instagramIdea:
          "Post: 'Restaurante é comércio que alimenta a alma! Feliz Dia do Comércio!'",
        gbpIdea:
          "Post: 'Comércio com sabor! Venha celebrar o Dia do Comércio conosco'",
        storyIdea:
          "Depoimento: 'Nosso restaurante — uma história de empreendedorismo e paixão'",
        blogIdea:
          "Artigo: 'O papel do restaurante no comércio da comunidade'",
        campaignIdea:
          "Campanha 'Mesa do Empreendedor' com evento especial para comerciantes da região",
      },
      oficina: {
        score: 70,
        reason:
          "Oficinas são estabelecimentos comerciais que prestam serviços essenciais.",
        instagramIdea:
          "Post: 'Oficina mecânica é comércio! Valorizando o trabalho do nosso time'",
        gbpIdea:
          "Post: 'Comércio que resolve! Manutenção automotiva com qualidade e confiança'",
        storyIdea:
          "Bastidores: 'Um dia na vida do nosso comércio — de abertura ao fechamento'",
        blogIdea:
          "Artigo: 'O mecânico empreendedor: transformando oficina em negócio de sucesso'",
        campaignIdea:
          "Campanha 'Dia do Mecânico Empreendedor' com desconto em serviços selecionados",
      },
    },
  },
  {
    id: "dia-mundial-animais-2026",
    title: "Dia Mundial dos Animais",
    slug: "dia-mundial-animais",
    month: 10,
    day: 4,
    type: ["conscientizacao", "comemorativa"],
    description: "Data internacional dedicada aos animais.",
    fullDescription:
      "O Dia Mundial dos Animais é celebrado em 4 de outubro em homenagem ao Dia de São Francisco de Assis, padroeiro dos animais. É uma oportunidade para empresas do segmento pet e de conscientização criarem conteúdos especiais.",
    keywords: [
      "dia mundial dos animais",
      "animais",
      "4 de outubro",
      "pets",
      "bem-estar",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      "pet-shop": {
        score: 100,
        reason:
          "Data mais importante do calendário pet mundial — momento de brilhar nas redes.",
        instagramIdea:
          "Live: 'Bate-papo com veterinário sobre cuidados com animais' + giveaway de produtos",
        gbpIdea:
          "Post: 'FELIZ DIA MUNDIAL DOS ANIMAIS! Celebre com promoções especiais'",
        storyIdea:
          "Maratona de stories: fotos e vídeos dos pets dos clientes + kit de presente surpresa",
        blogIdea:
          "Artigo: '10 coisas que você não sabia sobre o Dia Mundial dos Animais'",
        campaignIdea:
          "Campanha 'Amor Animal' com doação de ração, adoção de pets e 25% OFF em toda a loja",
      },
      dentista: {
        score: 25,
        reason:
          "Pode criar conteúdo leve sobre saúde bucal animal para engajamento.",
        instagramIdea:
          "Post divertido: 'E se pets tivessem consultórios dentais? 🦷🐾'",
        gbpIdea: "",
        storyIdea:
          "Quiz engraçado: 'Você sabia que pets também precisam de cuidados com a boca?'",
        blogIdea: "",
        campaignIdea: "",
      },
      barbearia: {
        score: 30,
        reason:
          "Estúdios de tosa podem criar conteúdo temático.",
        instagramIdea:
          "Post: 'Também somos apaixonados por pets! Conheça nossos serviços de tosa'",
        gbpIdea:
          "Post: 'Seu pet merece um visual incrível! Tosa profissional com amor'",
        storyIdea:
          "Enquete: 'Qual o nome do seu pet? Vamos celebrar juntos!'",
        blogIdea: "",
        campaignIdea: "",
      },
      restaurante: {
        score: 20,
        reason:
          "Restaurantes pet-friendly podem destacar a política de acolhimento.",
        instagramIdea:
          "Post: 'Nosso restaurante é pet-friendly! Venha com o seu companheiro 🐾'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "dia-do-dentista-2026",
    title: "Dia do Dentista",
    slug: "dia-do-dentista",
    month: 10,
    day: 10,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos profissionais de odontologia.",
    fullDescription:
      "O Dia do Dentista é celebrado em 10 de outubro em homenagem à fundação da primeira escola de odontologia do Brasil. É uma data para clínicas e profissionais de odontologia celebrarem sua profissão e engajarem com o público.",
    keywords: [
      "dia do dentista",
      "dentista",
      "odontologia",
      "10 de outubro",
      "sorriso",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      dentista: {
        score: 100,
        reason:
          "É o dia da profissão — momento máximo de visibilidade e engajamento para clínicas.",
        instagramIdea:
          "Reel: 'Bastidores do consultório — conheça nossa equipe de dentistas' + live com perguntas e respostas",
        gbpIdea:
          "Post: 'FELIZ DIA DO DENTISTA! Conheça nossa equipe e agende sua avaliação!'",
        storyIdea:
          "Timeline: 'A história da nossa clínica e cada profissional da equipe'",
        blogIdea:
          "Artigo: '10 motivos para celebrar o Dia do Dentista — e cuidar do seu sorriso'",
        campaignIdea:
          "Campanha 'Sorriso Feliz' com avaliação gratuita, desconto em tratamentos e concurso de selfies sorridentes",
      },
      "pet-shop": {
        score: 30,
        reason:
          "Pet shops com produtos de saúde bucal animal podem criar conteúdo relevante.",
        instagramIdea:
          "Post: 'E o sorriso do seu pet? Conheça nossos produtos de higiene bucal animal'",
        gbpIdea: "",
        storyIdea:
          "Enquete: 'Você escama os dentes do seu pet? 🦷🐾'",
        blogIdea: "",
        campaignIdea: "",
      },
      barbearia: {
        score: 25,
        reason:
          "Relação muito distante — conteúdo apenas para engajamento geral.",
        instagramIdea:
          "Post leve: 'Barbeiro e dentista: dois profissionais que cuidam do seu visual! 😄'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
      restaurante: {
        score: 35,
        reason:
          "Restaurantes podem associar comida saudável com saúde bucal.",
        instagramIdea:
          "Post: 'Comida que faz bem para os dentes! Conheça nosso cardápio saudável'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "dia-professor-2026",
    title: "Dia do Professor",
    slug: "dia-do-professor",
    month: 10,
    day: 15,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos educadores brasileiros.",
    fullDescription:
      "O Dia do Professor é celebrado em 15 de outubro em homenagem à criação da Escola Normal de Nova Friburgo. É uma data para empresas de todos os segmentos criarem promoções e conteúdos valorizando a educação.",
    keywords: [
      "dia do professor",
      "professor",
      "educador",
      "15 de outubro",
      "educação",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      restaurante: {
        score: 85,
        reason:
          "Restaurantes podem criar promoções especiais para professores.",
        instagramIdea:
          "Post: 'Professor merece um almoço especial! Desconto de 20% apresentando a carteira'",
        gbpIdea:
          "Post: 'Feliz Dia do Professor! Desconto especial para educadores no dia!'",
        storyIdea:
          "Enquete: 'Qual a melhor forma de agradecer um professor? Cardápio especial ou desconto?'",
        blogIdea:
          "Artigo: 'Dicas de restaurantes com desconto para professores'",
        campaignIdea:
          "Campanha 'Mesa do Professor' com desconto de 20% para educadores em todo o cardápio",
      },
      barbearia: {
        score: 80,
        reason:
          "Barbearias podem oferecer promoções exclusivas para professores.",
        instagramIdea:
          "Post: 'Professor, merece um visual novo! Desconto especial no dia!'",
        gbpIdea:
          "Post: 'Feliz Dia do Professor! Combo especial com desconto para educadores'",
        storyIdea:
          "Bastidores: 'Preparando o espaço para celebrar os professores'",
        blogIdea:
          "Artigo: 'Professores merecem cuidados: dicas de bem-estar para educadores'",
        campaignIdea:
          "Campanha 'Professor Arrasando' com combo corte + barba + hidratação com desconto",
      },
      dentista: {
        score: 75,
        reason:
          "Professores muitas vezes adiam cuidados dentais — clínicas podem criar incentivos.",
        instagramIdea:
          "Post: 'Professor, cuide do sorriso! Avaliação gratuita para educadores'",
        gbpIdea:
          "Post: 'Feliz Dia do Professor! Pacote especial de saúde bucal para educadores'",
        storyIdea:
          "Depoimento: 'Professora que fez tratamento na nossa clínica'",
        blogIdea:
          "Artigo: 'A importância da saúde bucal para educadores'",
        campaignIdea:
          "Campanha 'Sorriso do Professor' com avaliação gratuita e desconto em limpeza",
      },
      "pet-shop": {
        score: 55,
        reason:
          "Muitos professores são tutores de pets — pode criar promoções temáticas.",
        instagramIdea:
          "Post: 'E o pet do professor? Desconto especial no Dia do Professor!'",
        gbpIdea:
          "Post: 'Professores, presenteiem seu pet! Desconto especial no dia!'",
        storyIdea:
          "Enquete: 'Quantos pets o seu professor favorito tem? 🐾'",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "dia-criancas-2026",
    title: "Dia das Crianças",
    slug: "dia-das-criancas",
    month: 10,
    day: 12,
    type: ["comemorativa", "comercial"],
    description: "Celebração das crianças brasileiras.",
    fullDescription:
      "O Dia das Crianças, celebrado em 12 de outubro, é feriado no Brasil e uma data comercial importante. É uma oportunidade para empresas de todos os segmentos criarem campanhas focadas em famílias e crianças.",
    keywords: [
      "dia das crianças",
      "crianças",
      "12 de outubro",
      "infantil",
      "família",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      restaurante: {
        score: 90,
        reason:
          "Restaurantes com áreas infantis e cardápios kids lotam neste dia.",
        instagramIdea:
          "Reel: 'Nosso cardápio kids é uma festa! Venha comemorar o Dia das Crianças'",
        gbpIdea:
          "Post: 'Dia das Crianças especial! Kids comemoram grátis no almoço!'",
        storyIdea:
          "Cobertura ao vivo: brinquedos e entretenimento no restaurante",
        blogIdea:
          "Artigo: 'Restaurantes com melhor estrutura para crianças na cidade'",
        campaignIdea:
          "Campanha 'Festa Kids' com cardápio especial, brindes e entretenimento ao vivo",
      },
      "pet-shop": {
        score: 80,
        reason:
          "Crianças são grandes influenciadoras nas compras de produtos pet.",
        instagramIdea:
          "Carrossel: 'Brinquedos e presentes perfeitos para as crianças amantes de pets'",
        gbpIdea:
          "Post: 'Dia das Crianças Pet! Kit presente especial com desconto'",
        storyIdea:
          "Sorteio: 'Presenteie seu pequeno com um kit completo de cuidados pet'",
        blogIdea:
          "Artigo: 'Como ensinar crianças a cuidar dos pets'",
        campaignIdea:
          "Campanha 'Petzinho' com kit presente kids e atividades educativas sobre animais",
      },
      dentista: {
        score: 75,
        reason:
          "Clínicas infantis podem criar eventos e promoções especiais.",
        instagramIdea:
          "Post: 'Leve seu filho para conhecer o consultório! Visita especial no Dia das Crianças'",
        gbpIdea:
          "Post: 'Dia das Crianças no consultório! Atividades, brindes e avaliação gratuita'",
        storyIdea:
          "Bastidores: 'Preparando o consultório para receber as crianças'",
        blogIdea:
          "Artigo: 'Como deixar a ida ao dentista divertida para as crianças'",
        campaignIdea:
          "Campanha 'Sorrisinho Feliz' com avaliação infantil gratuita e brindes",
      },
      barbearia: {
        score: 50,
        reason:
          "Barbearias podem criar promoções para cortes infantis.",
        instagramIdea:
          "Post: 'Corte infantil especial! Seu pequeno merece um visual novo'",
        gbpIdea:
          "Post: 'Dia das Crianças! Corte infantil com desconto especial'",
        storyIdea:
          "Enquete: 'Qual o corte que seu filho quer? 🧒✂️'",
        blogIdea: "",
        campaignIdea: "",
      },
      construcao: {
        score: 35,
        reason:
          "Relação distante — pode criar conteúdo sobre 'construindo o futuro para as crianças'.",
        instagramIdea:
          "Post: 'Construindo o futuro das crianças! Projetos que transformam escolas'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "dia-funcionario-publico-2026",
    title: "Dia do Funcionário Público",
    slug: "dia-funcionario-publico",
    month: 10,
    day: 28,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos servidores públicos brasileiros.",
    fullDescription:
      "O Dia do Funcionário Público é celebrado em 28 de outubro. É uma data para empresas oferecerem promoções e conteúdos voltados aos milhões de servidores públicos do país.",
    keywords: [
      "dia do funcionário público",
      "servidor público",
      "28 de outubro",
      "funcionário público",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      restaurante: {
        score: 85,
        reason:
          "Restaurantes em regiões de órgãos públicos podem oferecer descontos para servidores.",
        instagramIdea:
          "Post: 'Servidor público, merece um almoço especial! Desconto de 15% no dia!'",
        gbpIdea:
          "Post: 'Feliz Dia do Funcionário Público! Promoção especial no almoço'",
        storyIdea:
          "Enquete: 'Qual prato o servidor público mais pede? 🍽️'",
        blogIdea:
          "Artigo: 'Restaurantes com desconto para servidores públicos'",
        campaignIdea:
          "Campanha 'Mesa do Servidor' com desconto especial apresentando a identificação funcional",
      },
      barbearia: {
        score: 80,
        reason:
          "Barbeiros podem criar promoções para servidores públicos.",
        instagramIdea:
          "Post: 'Servidor público, merece cuidar da aparência! Combo especial no dia!'",
        gbpIdea:
          "Post: 'Dia do Funcionário Público! Desconto especial em serviços de barba e cabelo'",
        storyIdea:
          "Depoimento: 'Servidor público que é cliente fiel da barbearia'",
        blogIdea:
          "Artigo: 'Dicas de bem-estar para servidores públicos'",
        campaignIdea:
          "Campanha 'Servidor Arrasando' com combo corte + barba com desconto para servidores",
      },
      dentista: {
        score: 70,
        reason:
          "Clínicas podem oferecer pacotes especiais para servidores.",
        instagramIdea:
          "Post: 'Servidor público, cuide do sorriso! Pacote especial no Dia do Funcionário Público'",
        gbpIdea:
          "Post: 'Avaliação gratuita para servidores públicos! Agende já!'",
        storyIdea:
          "Caixinha: 'Você é servidor público? Me conte sobre seus cuidados com a saúde bucal'",
        blogIdea:
          "Artigo: 'Saúde bucal do servidor público: por que não adiar o dentista'",
        campaignIdea:
          "Campanha 'Sorriso do Servidor' com avaliação gratuita e desconto em limpeza",
      },
      "pet-shop": {
        score: 55,
        reason:
          "Muitos servidores são tutores de pets — promoções para os pets dos servidores.",
        instagramIdea:
          "Post: 'E o pet do servidor público? Desconto especial no dia!'",
        gbpIdea:
          "Post: 'Funcionário público, presenteie seu pet! Promoção especial!'",
        storyIdea:
          "Enquete: 'Quantos servidores públicos são tutores de pet? 🐾'",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "halloween-2026",
    title: "Dia de Halloween",
    slug: "halloween",
    month: 10,
    day: 31,
    type: ["comemorativa", "sazonal"],
    description: "Celebração do Halloween com fantasias e diversão.",
    fullDescription:
      "O Halloween, embora não seja tradição brasileira, ganha cada vez mais espaço no país. É uma oportunidade para empresas criarem conteúdos criativos e promoções temáticas.",
    keywords: [
      "halloween",
      "31 de outubro",
      "fantasia",
      "festas",
      "terror",
    ],
    channels: ["instagram", "google-business", "blog"],
    segments: {
      restaurante: {
        score: 85,
        reason:
          "Restaurantes com temas de terror e decoração especial atraem público.",
        instagramIdea:
          "Reel: 'Nosso cardápio de Halloween — pratos assustadoramente deliciosos!'",
        gbpIdea:
          "Post: 'Noite de Halloween no restaurante! Decoração temática e cardápio especial'",
        storyIdea:
          "Bastidores: 'Preparando a decoração de Halloween do restaurante'",
        blogIdea:
          "Artigo: 'Receitas de Halloween para fazer em casa'",
        campaignIdea:
          "Campanha 'Noite de Terror' com jantar temático, prêmios de melhor fantasia e happy hour especial",
      },
      barbearia: {
        score: 75,
        reason:
          "Barbearias podem criar conteúdos criativos com temas de terror.",
        instagramIdea:
          "Reel: 'Transformação de Halloween — do barbeiro para o vampiro!'",
        gbpIdea:
          "Post: 'Visual de Halloween! Venha fazer uma transformação assustadora'",
        storyIdea:
          "Enquete: 'Qual visual de Halloween você escolheria? Vampiro, zumbi ou fantasma?'",
        blogIdea:
          "Artigo: '3 visuais de Halloween que você pode criar com um barbeiro'",
        campaignIdea:
          "Campanha 'Transformação Terror' com promoção em serviços e concurso de fotos",
      },
      dentista: {
        score: 60,
        reason:
          "Clínicas podem criar conteúdo divertido sobre Halloween e dentes.",
        instagramIdea:
          "Post: 'Dentes de vampiro? Conheça os mitos e verdades sobre o Halloween! 🦷🧛'",
        gbpIdea:
          "Post: 'Halloween no consultório! Dicas para proteger os dentes doces do Halloween'",
        storyIdea:
          "Quiz: 'Doces de Halloween: quais são mais ruins para os dentes?'",
        blogIdea:
          "Artigo: 'Como proteger seus dentes durante o Halloween'",
        campaignIdea: "",
      },
      "pet-shop": {
        score: 65,
        reason:
          "Pets com fantasias são uma tendência nas redes sociais.",
        instagramIdea:
          "Carrossel: 'Fantasias mais fofas para o seu pet no Halloween'",
        gbpIdea:
          "Post: 'Halloween Pet! Fantasias e acessórios para o seu companheiro'",
        storyIdea:
          "Sorteio: 'Mande foto do seu pet fantasiado e concorra a um kit presente!'",
        blogIdea:
          "Artigo: 'Halloween pet: como preparar seu animal para a festa'",
        campaignIdea:
          "Campanha 'Pet Horror' com fantasias, acessórios e concurso de fotos temáticas",
      },
    },
  },
  {
    id: "dia-do-barbeiro-2026",
    title: "Dia do Barbeiro",
    slug: "dia-do-barbeiro",
    month: 11,
    day: 25,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos profissionais da barba e cabelo.",
    fullDescription:
      "O Dia do Barbeiro é celebrado em 25 de novembro. É uma data importante para barbearias e profissionais de barba e cabelo celebrarem sua profissão e engajarem com o público.",
    keywords: [
      "dia do barbeiro",
      "barbeiro",
      "barba",
      "cabelo",
      "25 de novembro",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      barbearia: {
        score: 100,
        reason:
          "É o dia mais importante do segmento — momento máximo de visibilidade e promoções.",
        instagramIdea:
          "Reel: 'Bastidores do Dia do Barbeiro — celebrando a arte da navalha' + live com demo de corte",
        gbpIdea:
          "Post: 'FELIZ DIA DO BARBEIRO! Promoções imperdíveis no dia!'",
        storyIdea:
          "Cobertura ao vivo: filas na barbearia, clientes felizes e promoções",
        blogIdea:
          "Artigo: 'A história do barbeiro: profissão de tradição e arte'",
        campaignIdea:
          "Campanha 'Dia do Mestre da Navalha' com combo especial, brindes e evento aberto ao público",
      },
      "pet-shop": {
        score: 20,
        reason:
          "Relação muito distante — conteúdo apenas para engajamento geral.",
        instagramIdea:
          "Post leve: 'E se o pet tivesse seu barbeiro favorito? 😄✂️'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
      restaurante: {
        score: 40,
        reason:
          "Restaurantes podem criar promoções para barbeiros da região.",
        instagramIdea:
          "Post: 'Barbeiro, merece um almoço especial! Desconto no dia!'",
        gbpIdea:
          "Post: 'Feliz Dia do Barbeiro! Desconto especial para profissionais da barba'",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
      dentista: {
        score: 25,
        reason:
          "Relação distante — conteúdo apenas para engajamento.",
        instagramIdea:
          "Post: 'Barba e sorriso: dois elementos de confiança! Feliz Dia do Barbeiro!'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "dia-finados-2026",
    title: "Dia de Finados",
    slug: "dia-de-finados",
    month: 11,
    day: 2,
    type: ["feriado", "comemorativa"],
    description: "Feriado em homenagem aos falecidos.",
    fullDescription:
      "O Dia de Finados, também conhecido como Dia dos Mortos, é feriado nacional no Brasil. É um dia de recordação e respeito aos entes queridos que partiram.",
    keywords: [
      "dia de finados",
      "2 de novembro",
      "feriado",
      "falecidos",
      "memorial",
    ],
    channels: ["instagram", "google-business"],
    segments: {
      restaurante: {
        score: 50,
        reason:
          "Feriado — muitos restaurantes podem estar fechados, mas alguns oferecem refeições especiais.",
        instagramIdea:
          "Post: 'Em memória dos nossos entes queridos. Feliz Dia de Finados'",
        gbpIdea:
          "Post: 'Feriado de Finados — nosso horário especial de funcionamento'",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
      "pet-shop": {
        score: 40,
        reason:
          "Muitos tutores perderam pets — conteúdo de acolhimento e empatia.",
        instagramIdea:
          "Post sensível: 'Seu pet que partiu vive para sempre no seu coração 🐾❤️'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea:
          "Artigo: 'Como lidar com a perda do pet — dicas de acolhimento'",
        campaignIdea: "",
      },
      dentista: {
        score: 20,
        reason:
          "Pouca relação com a data — conteúdo apenas de respeito.",
        instagramIdea:
          "Post: 'Dia de Finados — honrando a memória de quem nos ensinou a sorrir'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
      barbearia: {
        score: 30,
        reason:
          "Feriado — pode publicar apenas mensagem de respeito.",
        instagramIdea:
          "Post: 'Em memória de todos que se foram. Feliz Dia de Finados'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "black-friday-2026",
    title: "Black Friday",
    slug: "black-friday",
    month: 11,
    day: 28,
    type: ["comercial", "marketing"],
    description: "O maior evento comercial do ano no Brasil.",
    fullDescription:
      "A Black Friday é o maior evento de compras do Brasil. É uma oportunidade para empresas de todos os segmentos criarem promoções agressivas, campanhas de marketing intenso e conteúdos voltados para conversão.",
    keywords: [
      "black friday",
      "28 de novembro",
      "promoção",
      "desconto",
      "oferta",
    ],
    channels: [
      "instagram",
      "google-business",
      "blog",
      "whatsapp",
      "email",
      "google-ads",
    ],
    segments: {
      "pet-shop": {
        score: 95,
        reason:
          "Produtos pet têm alta demanda na Black Friday — rações, acessórios e brinquedos voam.",
        instagramIdea:
          "Carrossel: 'TOP 10 produtos com maior desconto na Black Friday Pet' + contagem regressiva",
        gbpIdea:
          "Post: 'BLACK FRIDAY PET! Descontos de até 50% em produtos selecionados!'",
        storyIdea:
          "Contagem regressiva com produtos em destaque + flash sale de 2 horas",
        blogIdea:
          "Artigo: 'Melhores ofertas de Black Friday para pets em 2026'",
        campaignIdea:
          "Campanha 'Black Pet Friday' com 40% OFF em toda a loja, frete grátis e brinde para compras acima de R$200",
      },
      barbearia: {
        score: 85,
        reason:
          "Pacotes de serviços e produtos de barba vendem muito na Black Friday.",
        instagramIdea:
          "Reel: 'Black Friday na barbearia! Pacotes com até 40% OFF' + contagem regressiva",
        gbpIdea:
          "Post: 'BLACK FRIDAY BARBEARIA! Pacotes de serviços com descontos imperdíveis!'",
        storyIdea:
          "Flash sale: '10 primeiros clientes ganham 50% OFF em qualquer serviço!'",
        blogIdea:
          "Artigo: 'Por que a Black Friday é o melhor momento para investir no visual'",
        campaignIdea:
          "Campanha 'Visual Black' com pacotes de serviços com até 40% OFF e vale-presente com bônus",
      },
      restaurante: {
        score: 80,
        reason:
          "Restaurantes com delivery podem criar promoções especiais de Black Friday.",
        instagramIdea:
          "Post: 'BLACK FRIDAY NO PRATO! Combo especial com desconto no delivery!'",
        gbpIdea:
          "Post: 'Black Friday gastronômica! Delivery com desconto de até 30%'",
        storyIdea:
          "Enquete: 'Qual combo Black Friday você pediria?' + votação",
        blogIdea:
          "Artigo: 'Black Friday gastronômica: como restaurantes podem se destacar'",
        campaignIdea:
          "Campanha 'Black Food Friday' com combos exclusivos, cashback e frete grátis no delivery",
      },
      dentista: {
        score: 75,
        reason:
          "Tratamentos estéticos e preventivos podem ter promoções atrativas.",
        instagramIdea:
          "Post: 'BLACK FRIDAY DENTAL! Clareamento e limpeza com desconto especial'",
        gbpIdea:
          "Post: 'Aproveite a BlackFriday! Pacotes de tratamento com até 30% OFF'",
        storyIdea:
          "Caixinha: 'Qual tratamento dental você faria se tivesse desconto?'",
        blogIdea:
          "Artigo: 'Black Friday na odontologia: é值得 investir em tratamentos?'",
        campaignIdea:
          "Campanha 'Sorriso Black' com clareamento, limpeza e avaliação com desconto especial",
      },
      construcao: {
        score: 70,
        reason:
          "Materiais de construção podem ter promoções para reformas de fim de ano.",
        instagramIdea:
          "Carrossel: 'BLACK FRIDAY na construção! Materiais com desconto para sua obra'",
        gbpIdea:
          "Post: 'Black Friday construção! Materiais e serviços com preços especiais'",
        storyIdea:
          "Enquete: 'Tá planejando obra? A Black Friday é sua chance!'",
        blogIdea:
          "Artigo: 'Como aproveitar a Black Friday para materiais de construção'",
        campaignIdea:
          "Campanha 'Obra Black' com desconto em materiais e orçamento gratuito para reformas",
      },
      oficina: {
        score: 65,
        reason:
          "Peças e serviços automotivos podem ter promoções de fim de ano.",
        instagramIdea:
          "Post: 'BLACK FRIDAY AUTOMOTIVA! Desconto em peças e serviços!'",
        gbpIdea:
          "Post: 'Black Friday na oficina! Manutenção com desconto especial'",
        storyIdea:
          "Enquete: 'Qual serviço seu carro precisa? Aproveite a Black Friday!'",
        blogIdea:
          "Artigo: 'Black Friday automotiva: o que vale a pena comprar'",
        campaignIdea:
          "Campanha 'Carro Black' com desconto em revisão, peças e acessórios automotivos",
      },
    },
    planning: {
      planningStart: "10-01",
      publishingStart: "11-01",
      intensificationStart: "11-20",
    },
  },
  {
    id: "dia-engenheiro-2026",
    title: "Dia do Engenheiro",
    slug: "dia-do-engenheiro",
    month: 6,
    day: 11,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos engenheiros brasileiros.",
    fullDescription:
      "O Dia do Engenheiro é celebrado em 11 de junho. É uma data para empresas do setor de construção civil e engenharia celebrarem seus profissionais.",
    keywords: [
      "dia do engenheiro",
      "engenheiro",
      "engenharia",
      "11 de junho",
      "construção",
    ],
    channels: ["instagram", "google-business", "blog"],
    segments: {
      construcao: {
        score: 100,
        reason:
          "É o dia da profissão — momento de valorizar engenheiros e demonstrar competência técnica.",
        instagramIdea:
          "Reel: 'Conheça nossos engenheiros e o que eles constroem para você' + bastidores de obras",
        gbpIdea:
          "Post: 'FELIZ DIA DO ENGENHEIRO! Nossa equipe técnica está pronta para seu projeto!'",
        storyIdea:
          "Entrevista: 'Nosso engenheiro principal conta o que o motiva na profissão'",
        blogIdea:
          "Artigo: 'A importância de ter um engenheiro qualificado na sua obra'",
        campaignIdea:
          "Campanha 'Engenheiro de Verdade' com consultoria gratuita e projetos com assinatura responsável",
      },
      oficina: {
        score: 40,
        reason:
          "Engenheiros mecânicos trabalham em oficinas — pode criar conteúdo sobre a profissão.",
        instagramIdea:
          "Post: 'Engenheiro mecânico: o profissional que mantém sua máquina funcionando'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea:
          "Artigo: 'O papel do engenheiro mecânico na manutenção automotiva'",
        campaignIdea: "",
      },
      restaurante: {
        score: 30,
        reason:
          "Relação distante — pode criar promoções para engenheiros da região.",
        instagramIdea:
          "Post: 'Engenheiro, merece um almoço especial! Desconto apresentando a CREA'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
      barbearia: {
        score: 25,
        reason:
          "Relação distante — conteúdo apenas para engajamento geral.",
        instagramIdea:
          "Post leve: 'Engenheiro do visual! O barbeiro também é um profissional técnico 😄'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "natal-2026",
    title: "Natal",
    slug: "natal",
    month: 12,
    day: 25,
    type: ["feriado", "comemorativa", "comercial"],
    description: "Celebração do Natal — data mais emotiva do ano.",
    fullDescription:
      "O Natal é a data mais emotiva e comercial do Brasil. É feriado nacional e uma oportunidade para empresas de todos os segmentos criarem campanhas especiais, promoções de fim de ano e conteúdos emocionais.",
    keywords: [
      "natal",
      "25 de dezembro",
      "natal de cristo",
      "feriado",
      "papai noel",
      "presente",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp", "email"],
    segments: {
      restaurante: {
        score: 95,
        reason:
          "Jantar de Natal é tradição — restaurantes com menus especiais lotam.",
        instagramIdea:
          "Reel: 'Nosso jantar de Natal é uma experiência inesquecível' + tour da decoração",
        gbpIdea:
          "Post: 'CEIA DE NATAL ESPECIAL! Reserve sua mesa e viva uma noite mágica!'",
        storyIdea:
          "Countdown: 'Faltam X dias! Últimas vagas para o jantar de Natal'",
        blogIdea:
          "Artigo: 'Os melhores restaurantes para ceia de Natal na cidade'",
        campaignIdea:
          "Campanha 'Noite de Natal' com menu degustação, decoração temática e música ao vivo",
      },
      "pet-shop": {
        score: 85,
        reason:
          "Pets são parte da família — presentes de Natal para pets são tendência.",
        instagramIdea:
          "Carrossel: 'Presentes de Natal para o seu pet que ele vai adorar' + embalagem especial",
        gbpIdea:
          "Post: 'Natal Pet! Presenteie seu companheiro com amor e carinho'",
        storyIdea:
          "Sorteio: 'Mande foto do seu pet com a roupinha de Natal e concorra a um kit presente!'",
        blogIdea:
          "Artigo: 'Guia de presentes de Natal para pets 2026'",
        campaignIdea:
          "Campanha 'Natal Pet' com kit presente, roupinha de Natal e pacote de banho e tosa",
      },
      barbearia: {
        score: 75,
        reason:
          "Homens buscam aparência para as festas de fim de ano.",
        instagramIdea:
          "Reel: 'Visual de Natal: 3 looks para você arrasar nas festas'",
        gbpIdea:
          "Post: 'Reserve seu horário para ficar impecável no Natal!'",
        storyIdea:
          "Enquete: 'Corte novo ou clássico para o Natal? 🎄'",
        blogIdea:
          "Artigo: 'Tendências de cortes masculinos para o fim de ano'",
        campaignIdea:
          "Campanha 'Natal Arrasando' com combo corte + barba + design de sobrancelhas",
      },
      dentista: {
        score: 65,
        reason:
          "Sorriso para as fotos de Natal é motivação para muitas pessoas.",
        instagramIdea:
          "Post: 'Sorriso de Natal! Agende sua limpeza e clareamento para brilhar nas festas'",
        gbpIdea:
          "Post: 'Fique com o sorriso mais bonito para o Natal! Pacote especial de fim de ano'",
        storyIdea:
          "Antes e depois: 'Paciente que fez clareamento para o Natal'",
        blogIdea:
          "Artigo: 'Como ter um sorriso perfeito para as fotos de Natal'",
        campaignIdea:
          "Campanha 'Sorriso de Natal' com clareamento, limpeza e avaliação com desconto",
      },
      construcao: {
        score: 60,
        reason:
          "Obras que finalizam antes do Natal criam emoção nos clientes.",
        instagramIdea:
          "Post: 'Entrega de obra antes do Natal — o presente mais bonito que podemos dar!'",
        gbpIdea:
          "Post: 'Projeto pronto para o Natal! Conheça nossas obras finalizadas'",
        storyIdea:
          "Depoimento: 'Cliente que recebeu a obra antes do Natal'",
        blogIdea:
          "Artigo: 'Como planejar sua obra para entregar antes do Natal'",
        campaignIdea:
          "Campanha 'Natal na Obra' com prazos garantidos e condições especiais para projetos",
      },
      oficina: {
        score: 55,
        reason:
          "Revisão antes das viagens de Natal pode ser uma boa campanha.",
        instagramIdea:
          "Post: 'Viajando no Natal? Faça a revisão do seu carro antes!'",
        gbpIdea:
          "Post: 'Revisão de fim de ano! Viaje tranquilo com seu carro revisado'",
        storyIdea:
          "Enquete: 'Você revisa o carro antes de viajar no Natal?'",
        blogIdea:
          "Artigo: 'Checklist de revisão antes da viagem de Natal'",
        campaignIdea:
          "Campanha 'Viaje Seguro' com revisão completa com desconto e verificação gratuita",
      },
    },
    planning: {
      planningStart: "11-01",
      publishingStart: "12-01",
      intensificationStart: "12-15",
    },
  },
  {
    id: "dia-arvore-2026",
    title: "Dia da Árvore",
    slug: "dia-da-arvore",
    month: 9,
    day: 21,
    type: ["conscientizacao", "comemorativa"],
    description: "Data de conscientização sobre preservação florestal.",
    fullDescription:
      "O Dia da Árvore é celebrado em 21 de setembro no Brasil. É uma data para empresas demonstrarem compromisso ambiental e criarem conteúdos sobre preservação e sustentabilidade.",
    keywords: [
      "dia da árvore",
      "21 de setembro",
      "árvore",
      "meio ambiente",
      "reflorestamento",
    ],
    channels: ["instagram", "google-business", "blog"],
    segments: {
      construcao: {
        score: 90,
        reason:
          "Construção sustentável pode destacar projetos com árvores e paisagismo.",
        instagramIdea:
          "Reel: 'Como incorporar árvores no projeto da sua casa' + antes e depois",
        gbpIdea:
          "Post: 'Construção sustentável! Projetos que preservam árvores e valorizam o imóvel'",
        storyIdea:
          "Tour: 'Árvores que preservamos nas nossas obras'",
        blogIdea:
          "Artigo: 'Paisagismo sustentável: como escolher árvores para seu projeto'",
        campaignIdea:
          "Campanha 'Construção Verde' com projeto de paisagismo e plantio de árvores em cada obra",
      },
      "pet-shop": {
        score: 50,
        reason:
          "Pets vivem ao ar livre — pet shops podem promover conscientização ambiental.",
        instagramIdea:
          "Post: 'Árvores fazem bem para os pets! Conheça as espécies pet-friendly'",
        gbpIdea:
          "Post: 'Dia da Árvore! Produtos sustentáveis para o seu pet'",
        storyIdea:
          "Enquete: 'Seu pet gosta de ficar ao ar livre? 🌳🐾'",
        blogIdea:
          "Artigo: 'Árvores seguras para cães e gatos'",
        campaignIdea: "",
      },
      restaurante: {
        score: 55,
        reason:
          "Restaurantes podem destacar ingredientes de origem sustentável.",
        instagramIdea:
          "Post: 'Do campo à mesa: ingredientes que preservam as árvores'",
        gbpIdea:
          "Post: 'Restaurante sustentável! Ingredientes de cadeia produtiva responsável'",
        storyIdea:
          "Bastidores: 'Conheça a origem dos nossos ingredientes'",
        blogIdea:
          "Artigo: 'Restaurantes e sustentabilidade: como começar'",
        campaignIdea: "",
      },
      oficina: {
        score: 35,
        reason:
          "Relação distante — pode criar conteúdo sobre compensação ambiental.",
        instagramIdea:
          "Post: 'Compensação ambiental: nossa oficina planta uma árvore para cada carro atendido'",
        gbpIdea: "",
        storyIdea: "",
        blogIdea: "",
        campaignIdea: "",
      },
    },
  },
  {
    id: "semana-consumidor-2026",
    title: "Semana do Consumidor",
    slug: "semana-do-consumidor",
    month: 3,
    day: 13,
    year: 2026,
    type: ["comercial", "conscientizacao"],
    description:
      "Semana que antecede o Dia do Consumidor com ações especiais.",
    fullDescription:
      "A Semana do Consumidor é um período que antecede o Dia do Consumidor (15 de março) com ações especiais de empresas focadas em direitos e qualificação do consumidor.",
    keywords: [
      "semana do consumidor",
      "consumidor",
      "direitos",
      "qualidade",
      "13 de março",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      oficina: {
        score: 85,
        reason:
          "Oficinas podem criar campanhas de transparência durante toda a semana.",
        instagramIdea:
          "Carrossel: 'Semana do Consumidor na Oficina — conhecendo seus direitos'",
        gbpIdea:
          "Post: 'Semana do Consumidor! Venha conferir nossos protocolos de transparência'",
        storyIdea:
          "Série de stories: 'Um direito por dia do consumidor'",
        blogIdea:
          "Artigo: 'Checklist do consumidor: o que verificar ao levar o carro à oficina'",
        campaignIdea:
          "Campanha 'Oficina Transparente' com orçamento detalhado e garantia por escrito",
      },
      construcao: {
        score: 80,
        reason:
          "Setor com muitas reclamações — semana do consumidor é oportunidade de se diferenciar.",
        instagramIdea:
          "Carrossel: '5 dicas para escolher uma construtora confiável'",
        gbpIdea:
          "Post: 'Semana do Consumidor na Construção! Conheça nossas garantias'",
        storyIdea:
          "Enquete: 'O que mais te preocupa em uma obra? Atraso, qualidade ou preço?'",
        blogIdea:
          "Artigo: 'Direitos do consumidor na construção civil'",
        campaignIdea:
          "Campanha 'Construção com Garantia' com contrato transparente e assistência pós-obra",
      },
      dentista: {
        score: 70,
        reason:
          "Clínicas podem destacar transparência nos tratamentos e orçamentos.",
        instagramIdea:
          "Post: 'Transparência no tratamento: como funciona nossa avaliação'",
        gbpIdea:
          "Post: 'Semana do Consumidor! Avaliação completa com orçamento detalhado'",
        storyIdea:
          "Caixinha: 'O que perguntar ao dentista antes de qualquer tratamento'",
        blogIdea:
          "Artigo: 'Direitos do paciente no consultório odontológico'",
        campaignIdea:
          "Campanha 'Odontologia Transparente' com orçamento detalhado e plano de tratamento claro",
      },
      restaurante: {
        score: 65,
        reason:
          "Restaurantes podem promover ações de fidelização durante a semana.",
        instagramIdea:
          "Post: 'Semana do Consumidor! Valorizamos cada cliente que nos escolhe'",
        gbpIdea:
          "Post: 'Qualidade que você pode confiar! Venha nos visitar na Semana do Consumidor'",
        storyIdea:
          "Depoimentos de clientes fiéis",
        blogIdea:
          "Artigo: 'Como restaurantes podem se destacar na Semana do Consumidor'",
        campaignIdea:
          "Campanha 'Cliente VIP' com programa de fidelidade e desconto especial na semana",
      },
    },
  },
  {
    id: "dia-sao-joao-2026",
    title: "Dia de São João",
    slug: "dia-de-sao-joao",
    month: 6,
    day: 24,
    type: ["feriado", "comemorativa", "regional"],
    description:
      "Festas juninas que celebram São João em todo o Brasil.",
    fullDescription:
      "O Dia de São João é um dos feriados mais celebrados no Brasil, especialmente no Nordeste. As festas juninas são uma tradição cultural que movimenta o comércio e a gastronomia.",
    keywords: [
      "são joão",
      "festas juninas",
      "24 de junho",
      "festa junina",
      "forró",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      restaurante: {
        score: 95,
        reason:
          "Festas juninas são um paraíso gastronômico — restaurantes criam cardápios temáticos especiais.",
        instagramIdea:
          "Reel: 'Nosso cardápio junino é uma festa! Comidas típicas que você precisa experimentar'",
        gbpIdea:
          "Post: 'SÃO JOÃO NO RESTAURANTE! Cardápio especial com comidas típicas!'",
        storyIdea:
          "Bastidores: 'Preparando as panelas de canjica e paçoca'",
        blogIdea:
          "Artigo: 'As melhores comidas juninas para servir no seu restaurante'",
        campaignIdea:
          "Campanha 'Festa Junina Gastronômica' com buffet de comidas típicas, quentão e forró ao vivo",
      },
      "pet-shop": {
        score: 45,
        reason:
          "Pets podem participar das festas com acessórios temáticos.",
        instagramIdea:
          "Post: 'Pet junino! Acessórios temáticos para seu companheiro'",
        gbpIdea:
          "Post: 'São João Pet! Roupas e acessórios de festa junina para seu pet'",
        storyIdea:
          "Enquete: 'Seu pet participaria da quadrilha? 🐾🎉'",
        blogIdea:
          "Artigo: 'Dicas para incluir o pet nas festas juninas com segurança'",
        campaignIdea: "",
      },
      barbearia: {
        score: 50,
        reason:
          "Barbearias podem criar promoções para quem vai às festas juninas.",
        instagramIdea:
          "Post: 'Visual de festa junina! Venha se arrumar para o São João'",
        gbpIdea:
          "Post: 'Ficou bonito pro São João? Reserve seu horário!'",
        storyIdea:
          "Enquete: 'Qual visual você escolhe para o São João? Clássico ou ousado?'",
        blogIdea: "",
        campaignIdea: "",
      },
      dentista: {
        score: 40,
        reason:
          "Comidas doces juninas podem ser tema para dicas de saúde bucal.",
        instagramIdea:
          "Post: 'Doces juninos: como equilibrar a festa com saúde bucal 🦷🍬'",
        gbpIdea: "",
        storyIdea:
          "Quiz: 'Qual doce junino faz mais mal para os dentes?'",
        blogIdea:
          "Artigo: 'Cuidados dentais durante as festas juninas'",
        campaignIdea: "",
      },
    },
  },

  {
    id: "recesso-fascom-2026",
    title: "Recesso de Férias de Verão",
    slug: "recesso-verao",
    month: 1,
    day: 15,
    type: ["sazonal"],
    description:
      "Período de férias de verão com aumento do consumo.",
    fullDescription:
      "O recesso de férias de verão, que vai de meados de dezembro ao fim de janeiro, é um período de alto consumo em muitos segmentos. Empresas podem criar campanhas voltadas para viagens, lazer e compras de fim de ano.",
    keywords: [
      "férias",
      "verão",
      "recesso",
      "janeiro",
      "consumo",
      "viagem",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {
      restaurante: {
        score: 80,
        reason:
          "Restaurantes em cidades turísticas lotam durante o verão.",
        instagramIdea:
          "Post: 'Verão no restaurante! Cardápio especial de praia e frutos do mar'",
        gbpIdea:
          "Post: 'Férias de verão! Venha saborear nosso cardápio especial da estação'",
        storyIdea:
          "Enquete: 'O que você prefere no verão? Comida leve ou pesada?'",
        blogIdea:
          "Artigo: 'Dicas de restaurante para o verão na cidade'",
        campaignIdea:
          "Campanha 'Verão Gastronômico' com cardápio de frutos do mar e happy hour especial",
      },
      "pet-shop": {
        score: 70,
        reason:
          "Pets precisam de cuidados extras no verão — clima quente é mais exigente.",
        instagramIdea:
          "Reel: 'Cuidados essenciais com pets no verão — não negligencie!'",
        gbpIdea:
          "Post: 'Verão pet! Produtos e dicas para manter seu pet fresco e saudável'",
        storyIdea:
          "Enquete: 'Como você protege seu pet do calor? 🐶☀️'",
        blogIdea:
          "Artigo: 'Guia completo de cuidados com pets no verão'",
        campaignIdea:
          "Campanha 'Pet Fresquinho' com kits de verão incluindo bebedouro e protetor solar pet",
      },
      barbearia: {
        score: 60,
        reason:
          "Homens buscam cortes mais curtos no verão.",
        instagramIdea:
          "Post: 'Cortes de verão: os visuais mais frescos para o calor'",
        gbpIdea:
          "Post: 'Verão chegou! Reserve seu corte de verão no nosso estúdio'",
        storyIdea:
          "Enquete: 'Corte curto ou médio no verão?'",
        blogIdea:
          "Artigo: 'Tendências de cortes masculinos para o verão 2026'",
        campaignIdea:
          "Campanha 'Verão Fresco' com combo corte curto + hidratação com desconto",
      },
      dentista: {
        score: 50,
        reason:
          "Férias são uma boa época para realizar tratamentos dentais.",
        instagramIdea:
          "Post: 'Férias de verão: aproveite para fazer o tratamento que você adia'",
        gbpIdea:
          "Post: 'Tem férias? Agende seu tratamento dental com desconto especial'",
        storyIdea:
          "Enquete: 'Você já aproveitou as férias para fazer algum tratamento dental?'",
        blogIdea:
          "Artigo: 'Por que as férias são o melhor momento para tratamentos dentais'",
        campaignIdea:
          "Campanha 'Férias dentais' com desconto em tratamentos ortodônticos e estéticos",
      },
    },
  },
  {
    id: "dia-do-cabeleireiro-2026",
    title: "Dia do Cabeleireiro",
    slug: "dia-do-cabeleireiro",
    month: 1,
    day: 19,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos profissionais de beleza e cabelo.",
    fullDescription:
      "O Dia Nacional do Cabeleireiro é celebrado em 19 de janeiro (Lei nº 12.592/2012) e também homenageia barbeiros, esteticistas, manicures, pedicures, depiladores e maquiadores. É uma das datas mais importantes do calendário de salões de beleza.",
    keywords: [
      "dia do cabeleireiro",
      "cabeleireiro",
      "salão de beleza",
      "cabelo",
      "19 de janeiro",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "01-01",
      publishingStart: "01-12",
      intensificationStart: "01-17",
    },
  },
  {
    id: "dia-nacional-fotografo-2026",
    title: "Dia do Fotógrafo",
    slug: "dia-do-fotografo",
    month: 1,
    day: 8,
    type: ["profissional", "comemorativa"],
    description: "Celebração nacional dos profissionais de fotografia.",
    fullDescription:
      "O Dia Nacional da Fotografia é celebrado em 8 de janeiro no Brasil, em homenagem a Hercule Florence, pioneiro da fotografia no país. É a data oficial dos fotógrafos e um momento para valorizar o trabalho por trás de cada imagem.",
    keywords: [
      "dia do fotógrafo",
      "fotografia",
      "fotógrafo",
      "8 de janeiro",
      "imagem",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "12-15",
      publishingStart: "01-01",
      intensificationStart: "01-05",
    },
  },
  {
    id: "dia-farmaceutico-2026",
    title: "Dia do Farmacêutico",
    slug: "dia-do-farmaceutico",
    month: 1,
    day: 20,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos farmacêuticos brasileiros.",
    fullDescription:
      "O Dia do Farmacêutico é celebrado em 20 de janeiro, data da fundação da Associação Brasileira de Farmacêuticos. É um momento para valorizar a profissão que cuida da saúde e da orientação sobre o uso correto de medicamentos.",
    keywords: [
      "dia do farmacêutico",
      "farmacêutico",
      "farmácia",
      "20 de janeiro",
      "medicamento",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "01-01",
      publishingStart: "01-13",
      intensificationStart: "01-18",
    },
  },
  {
    id: "dia-mundial-saude-2026",
    title: "Dia Mundial da Saúde",
    slug: "dia-mundial-da-saude",
    month: 4,
    day: 7,
    type: ["saude", "conscientizacao", "comemorativa"],
    description: "Data internacional de conscientização sobre saúde.",
    fullDescription:
      "Criado pela OMS em 1948, o Dia Mundial da Saúde é celebrado em 7 de abril. É uma oportunidade para empresas de saúde, bem-estar e alimentação criarem campanhas de prevenção, orientação e cuidado.",
    keywords: [
      "dia mundial da saúde",
      "saúde",
      "7 de abril",
      "bem-estar",
      "prevenção",
    ],
    channels: [
      "instagram",
      "google-business",
      "blog",
      "whatsapp",
      "email",
    ],
    segments: {},
    planning: {
      planningStart: "03-01",
      publishingStart: "03-25",
      intensificationStart: "04-01",
    },
  },
  {
    id: "dia-do-eletricista-2026",
    title: "Dia do Eletricista",
    slug: "dia-do-eletricista",
    month: 10,
    day: 17,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos profissionais de instalações elétricas.",
    fullDescription:
      "O Dia do Eletricista é celebrado em 17 de outubro no Brasil, valorizando os profissionais responsáveis pela instalação e manutenção de sistemas elétricos — essenciais para residências, comércios e indústrias.",
    keywords: [
      "dia do eletricista",
      "eletricista",
      "elétrica",
      "17 de outubro",
      "energia",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "09-15",
      publishingStart: "10-01",
      intensificationStart: "10-12",
    },
  },
  {
    id: "dia-corretor-imoveis-2026",
    title: "Dia do Corretor de Imóveis",
    slug: "dia-do-corretor-de-imoveis",
    month: 8,
    day: 27,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos corretores de imóveis brasileiros.",
    fullDescription:
      "O Dia do Corretor de Imóveis é celebrado em 27 de agosto, quando foi sancionado o Decreto-Lei nº 4.116/1942, que regulamentou a profissão no país. É uma data para celebrar o trabalho de quem realiza sonhos.",
    keywords: [
      "dia do corretor de imóveis",
      "corretor",
      "imobiliária",
      "imóvel",
      "27 de agosto",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "07-15",
      publishingStart: "08-10",
      intensificationStart: "08-22",
    },
  },
  {
    id: "dia-educacao-fisica-2026",
    title: "Dia do Profissional de Educação Física",
    slug: "dia-profissional-educacao-fisica",
    month: 9,
    day: 1,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos professores de educação física.",
    fullDescription:
      "O Dia do Profissional de Educação Física é celebrado em 1º de setembro, em referência à regulamentação da profissão no Brasil. É um momento para valorizar quem prescreve treinos com ciência e cuidado.",
    keywords: [
      "dia profissional educação física",
      "educação física",
      "professor de treino",
      "1 de setembro",
      "personal",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "08-01",
      publishingStart: "08-20",
      intensificationStart: "08-28",
    },
  },
  {
    id: "dia-veterinario-2026",
    title: "Dia do Veterinário",
    slug: "dia-do-veterinario",
    month: 9,
    day: 9,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos médicos veterinários brasileiros.",
    fullDescription:
      "O Dia do Médico Veterinário é celebrado em 9 de setembro no Brasil, em referência à criação da Escola Superior de Agricultura e Veterinária. É um momento para valorizar quem cuida da saúde dos animais.",
    keywords: [
      "dia do veterinário",
      "veterinário",
      "medicina veterinária",
      "9 de setembro",
      "animais",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "08-10",
      publishingStart: "08-28",
      intensificationStart: "09-05",
    },
  },
  {
    id: "dia-contador-2026",
    title: "Dia do Contador",
    slug: "dia-do-contador",
    month: 9,
    day: 22,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos contadores brasileiros.",
    fullDescription:
      "O Dia do Contador é celebrado em 22 de setembro, data da publicação do Decreto-Lei nº 9.295/1946, que criou o Conselho Federal de Contabilidade. É um momento para valorizar quem cuida das contas das empresas.",
    keywords: [
      "dia do contador",
      "contador",
      "contabilidade",
      "22 de setembro",
      "empresa",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "08-20",
      publishingStart: "09-08",
      intensificationStart: "09-18",
    },
  },
  {
    id: "dia-do-cliente-2026",
    title: "Dia do Cliente",
    slug: "dia-do-cliente",
    month: 7,
    day: 15,
    type: ["comercial", "comemorativa"],
    description: "Data comercial para valorizar os clientes.",
    fullDescription:
      "O Dia do Cliente é celebrado em 15 de julho no Brasil. É uma oportunidade para empresas de todos os segmentos reforçarem o relacionamento com quem mais importa, o cliente.",
    keywords: [
      "dia do cliente",
      "cliente",
      "15 de julho",
      "fidelização",
      "agradecimento",
    ],
    channels: [
      "instagram",
      "google-business",
      "blog",
      "whatsapp",
      "email",
    ],
    segments: {},
    planning: {
      planningStart: "06-01",
      publishingStart: "07-01",
      intensificationStart: "07-10",
    },
  },
  {
    id: "dia-advogado-2026",
    title: "Dia do Advogado",
    slug: "dia-do-advogado",
    month: 8,
    day: 11,
    type: ["profissional", "comemorativa"],
    description: "Homenagem aos advogados brasileiros.",
    fullDescription:
      "O Dia do Advogado é celebrado em 11 de agosto, data da criação dos dois primeiros cursos de Direito do Brasil (1827, em São Paulo e Olinda). É um momento fundamental para escritórios e profissionais do direito.",
    keywords: [
      "dia do advogado",
      "advogado",
      "direito",
      "11 de agosto",
      "jurídico",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "07-01",
      publishingStart: "07-25",
      intensificationStart: "08-06",
    },
  },
  {
    id: "dia-empreendedor-2026",
    title: "Dia do Empreendedor",
    slug: "dia-do-empreendedor",
    month: 10,
    day: 19,
    type: ["profissional", "comemorativa", "comercial"],
    description: "Celebração do empreendedorismo brasileiro.",
    fullDescription:
      "O Dia do Empreendedor é celebrado em 19 de outubro no Brasil. É uma data para celebrar quem cria negócios, gera empregos e impulsiona a economia — momento certeiro para serviços B2B.",
    keywords: [
      "dia do empreendedor",
      "empreendedor",
      "empreendedorismo",
      "19 de outubro",
      "negócios",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "09-15",
      publishingStart: "10-01",
      intensificationStart: "10-14",
    },
  },
  {
    id: "dia-namorados-2026",
    title: "Dia dos Namorados",
    slug: "dia-dos-namorados",
    month: 6,
    day: 12,
    type: ["comemorativa", "comercial"],
    description: "A data mais romântica do Brasil.",
    fullDescription:
      "O Dia dos Namorados é celebrado em 12 de junho no Brasil. É uma das datas comerciais mais importantes do varejo, com forte apelo para restaurantes, fotografia, beleza e presentes.",
    keywords: [
      "dia dos namorados",
      "namorados",
      "12 de junho",
      "casal",
      "presente",
    ],
    channels: [
      "instagram",
      "google-business",
      "blog",
      "whatsapp",
      "email",
    ],
    segments: {},
    planning: {
      planningStart: "04-15",
      publishingStart: "05-20",
      intensificationStart: "06-05",
    },
  },
  {
    id: "dia-mulher-2026",
    title: "Dia Internacional da Mulher",
    slug: "dia-internacional-da-mulher",
    month: 3,
    day: 8,
    type: ["comemorativa", "comercial"],
    description: "Celebração e valorização das mulheres.",
    fullDescription:
      "O Dia Internacional da Mulher é celebrado em 8 de março. É uma data de celebração e reflexão, que também movimenta comércio e serviços voltados ao público feminino.",
    keywords: [
      "dia internacional da mulher",
      "dia da mulher",
      "8 de março",
      "mulher",
      "celebração",
    ],
    channels: [
      "instagram",
      "google-business",
      "blog",
      "whatsapp",
      "email",
    ],
    segments: {},
    planning: {
      planningStart: "02-01",
      publishingStart: "02-20",
      intensificationStart: "03-04",
    },
  },
  {
    id: "segunda-carnaval-2026",
    title: "Carnaval (Segunda-feira)",
    slug: "segunda-de-carnaval",
    month: 2,
    day: 16,
    type: ["feriado", "comemorativa"],
    description: "Segunda-feira de Carnaval, ponto facultativo.",
    fullDescription:
      "A segunda-feira de Carnaval é ponto facultativo no Brasil. Muitas empresas liberam os funcionários para aproveitar o feriado prolongado, e o comércio costuma trabalhar em horário especial.",
    keywords: [
      "carnaval",
      "segunda de carnaval",
      "feriado",
      "16 de fevereiro",
      "festa",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "01-15",
      publishingStart: "02-05",
      intensificationStart: "02-12",
    },
  },
  {
    id: "carnaval-2026",
    title: "Carnaval",
    slug: "carnaval",
    month: 2,
    day: 17,
    type: ["feriado", "comemorativa"],
    description: "Terça-feira de Carnaval, a maior festa popular do país.",
    fullDescription:
      "O Carnaval é a maior festa popular do Brasil, com as comemorações mais fortes em Salvador, Rio de Janeiro, Recife e Olinda. Em 2026 cai em 17 de fevereiro e é ponto facultativo nacional.",
    keywords: [
      "carnaval",
      "festas de carnaval",
      "malhação",
      "fevereiro",
      "feriado",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "01-15",
      publishingStart: "02-05",
      intensificationStart: "02-12",
    },
  },
  {
    id: "sexta-feira-santa-2026",
    title: "Sexta-feira Santa",
    slug: "sexta-feira-santa",
    month: 4,
    day: 3,
    type: ["feriado", "comemorativa"],
    description: "Paixão de Cristo, feriado religioso nacional.",
    fullDescription:
      "A Sexta-feira Santa (Paixão de Cristo) celebra a crucificação de Jesus e é um dos principais feriados religiosos do Brasil, com observância nacional desde sempre em todo o país. Em 2026 cai em 3 de abril.",
    keywords: [
      "sexta-feira santa",
      "paixão de cristo",
      "páscoa",
      "semana santa",
      "abril",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
    planning: {
      planningStart: "03-01",
      publishingStart: "03-25",
      intensificationStart: "03-31",
    },
  },
  {
    id: "pascoa-2026",
    title: "Páscoa",
    slug: "pascoa",
    month: 4,
    day: 5,
    type: ["comemorativa", "comercial"],
    description: "Uma das datas comerciais mais fortes do varejo.",
    fullDescription:
      "A Páscoa celebra a ressurreição de Jesus e é uma das datas mais importantes do varejo, movimentando chocolate, restaurantes, presentes e confraternizações. Em 2026 cai em 5 de abril.",
    keywords: [
      "páscoa",
      "ovo de páscoa",
      "chocolate",
      "5 de abril",
      "semana santa",
    ],
    channels: [
      "instagram",
      "google-business",
      "blog",
      "whatsapp",
      "email",
    ],
    segments: {},
    planning: {
      planningStart: "02-15",
      publishingStart: "03-15",
      intensificationStart: "03-30",
    },
  },
  {
    id: "tiradentes-2026",
    title: "Tiradentes",
    slug: "tiradentes",
    month: 4,
    day: 21,
    type: ["feriado", "comemorativa"],
    description: "Feriado nacional em homenagem a Joaquim José da Silva Xavier.",
    fullDescription:
      "O Dia de Tiradentes (21 de abril) homenageia Joaquim José da Silva Xavier, líder da Inconfidência Mineira, morto em 1792. É um feriado nacional que lembra a luta pela independência do Brasil.",
    keywords: [
      "tiradentes",
      "inconfidência mineira",
      "21 de abril",
      "feriado",
      "história do brasil",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
  },
  {
    id: "corpus-christi-2026",
    title: "Corpus Christi",
    slug: "corpus-christi",
    month: 6,
    day: 4,
    type: ["feriado", "comemorativa"],
    description: "Celebração católica da Eucaristia (ponto facultativo).",
    fullDescription:
      "Corpus Christi celebra a Eucaristia e é ponto facultativo nacional, mas feriado em muitos municípios brasileiros. Em 2026 cai em 4 de junho, uma quinta-feira que emenda o fim de semana.",
    keywords: [
      "corpus christi",
      "eucaristia",
      "4 de junho",
      "feriado",
      "igreja católica",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
  },
  {
    id: "dia-dos-pais-2026",
    title: "Dia dos Pais",
    slug: "dia-dos-pais",
    month: 8,
    day: 9,
    type: ["comemorativa", "comercial"],
    description: "Uma das datas mais importantes do varejo brasileiro.",
    fullDescription:
      "O Dia dos Pais é celebrado no segundo domingo de agosto. Em 2026 cai em 9 de agosto e é uma excelente oportunidade para campanhas de presentes, restaurantes, barbearias e comércio.",
    keywords: [
      "dia dos pais",
      "pai",
      "presente",
      "9 de agosto",
      "família",
    ],
    channels: [
      "instagram",
      "google-business",
      "blog",
      "whatsapp",
      "email",
    ],
    segments: {},
    planning: {
      planningStart: "06-15",
      publishingStart: "07-20",
      intensificationStart: "08-03",
    },
  },
  {
    id: "independencia-brasil-2026",
    title: "Independência do Brasil",
    slug: "independencia-do-brasil",
    month: 9,
    day: 7,
    type: ["feriado", "comemorativa"],
    description: "7 de setembro, o grito do Ipiranga.",
    fullDescription:
      "O Dia da Independência do Brasil (7 de setembro) comemora o grito do Ipiranga em 1822, quando o Brasil tornou-se independente de Portugal. É um feriado nacional com desfiles cívicos.",
    keywords: [
      "independência do brasil",
      "7 de setembro",
      "grito do ipiranga",
      "feriado",
      "pátria",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
  },
  {
    id: "aparecida-2026",
    title: "Nossa Senhora Aparecida",
    slug: "nossa-senhora-aparecida",
    month: 10,
    day: 12,
    type: ["feriado", "comemorativa"],
    description: "Padroeira do Brasil, feriado nacional religioso.",
    fullDescription:
      "O Dia de Nossa Senhora Aparecida (12 de outubro) celebra a padroeira do Brasil e é um feriado nacional religioso. A data também é marcada pelo Dia das Crianças, uma das mais fortes datas do comércio.",
    keywords: [
      "nossa senhora aparecida",
      "padroeira do brasil",
      "12 de outubro",
      "feriado",
      "religioso",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
  },
  {
    id: "proclamacao-republica-2026",
    title: "Proclamação da República",
    slug: "proclamacao-da-republica",
    month: 11,
    day: 15,
    type: ["feriado", "comemorativa"],
    description: "15 de novembro, nascimento da República brasileira.",
    fullDescription:
      "A Proclamação da República (15 de novembro) marca a derrubada da monarquia e o início do regime republicano em 1889. Em 2026 cai em um domingo.",
    keywords: [
      "proclamação da república",
      "15 de novembro",
      "república",
      "feriado",
      "história do brasil",
    ],
    channels: ["instagram", "google-business", "whatsapp"],
    segments: {},
  },
  {
    id: "consciencia-negra-2026",
    title: "Dia da Consciência Negra",
    slug: "dia-da-consciencia-negra",
    month: 11,
    day: 20,
    type: ["feriado", "comemorativa"],
    description: "Dia Nacional de Zumbi e da Consciência Negra.",
    fullDescription:
      "O Dia Nacional de Zumbi e da Consciência Negra (20 de novembro) tornou-se feriado nacional em 2023 (Lei 14.759). Celebra a memória de Zumbi dos Palmares e a luta contra o racismo.",
    keywords: [
      "consciência negra",
      "zumbi dos palmares",
      "20 de novembro",
      "feriado",
      "igualdade racial",
    ],
    channels: ["instagram", "google-business", "blog", "whatsapp"],
    segments: {},
  },
];

// Merge extra segment data (novos segmentos) na base de datas.
for (const date of dates) {
  const extras = extraSegmentData[date.id];
  if (extras) {
    for (const [segmentId, data] of Object.entries(extras)) {
      date.segments[segmentId] = data;
    }
  }
}

export function getDateById(id: string): DateEntry | undefined {
  return dates.find((d) => d.id === id);
}

export function getDatesByMonth(month: number): DateEntry[] {
  return dates.filter((d) => d.month === month);
}

export function getDatesByType(type: DateEntry["type"][number]): DateEntry[] {
  return dates.filter((d) => d.type.includes(type));
}

export function getDatesBySegment(segmentId: string): DateEntry[] {
  return dates.filter((d) => segmentId in d.segments);
}

export function getUpcomingDates(days: number = 30): DateEntry[] {
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentDay = today.getDate();

  return dates
    .filter((d) => {
      const daysUntil = getDaysUntil(currentMonth, currentDay, d.month, d.day);
      return daysUntil >= 0 && daysUntil <= days;
    })
    .sort((a, b) => {
      const daysUntilA = getDaysUntil(
        currentMonth,
        currentDay,
        a.month,
        a.day,
      );
      const daysUntilB = getDaysUntil(
        currentMonth,
        currentDay,
        b.month,
        b.day,
      );
      return daysUntilA - daysUntilB;
    });
}

function getDaysUntil(
  fromMonth: number,
  fromDay: number,
  toMonth: number,
  toDay: number,
): number {
  const now = new Date();
  const currentYear = now.getFullYear();
  const target = new Date(currentYear, toMonth - 1, toDay);
  const from = new Date(currentYear, fromMonth - 1, fromDay);

  if (target < from) {
    target.setFullYear(currentYear + 1);
  }

  const diffTime = target.getTime() - from.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
