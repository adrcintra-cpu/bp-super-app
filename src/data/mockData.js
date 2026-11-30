export const mockCustomer = {
  firstName: "Fernando",
  name: "Fernando Ernerto",
  initials: "FE",
  cpf: "123.456.789-00",
  birthDate: "12/04/1972",
  civilStatus: "Casado",
  customerSince: 2018,
  address: {
    street: "Al. Rio Negro - Alphaville",
    number: "161",
    zipCode: "06454-000",
    city: "Barueri",
    state: "SP",
  },
  contacts: {
    email: "fernando.ernerto@email.com",
    phone: "(11) 99876-5432",
  },
};

export const mockPlan = {
  name: "TOTAL+",
  status: "active",
  monthlyAmount: "R$ 250,00",
  contract: "BP-2018-0315-248197",
  startDate: "15/03/2018",
  nextDueDate: "10/12/2026",
  cardNumber: "BP-248197-22",
  // Dados do palco "Seu plano" (Início)
  displayName: "BD FAMILIA TOTAL MAIS",
  product: "TOTAL MAIS",
  contractNumber: "999201",
  validity: "Vigente",
  clientSince: "2 de janeiro de 2025",
  overdue: { late: 3, expired: 1 },
};

export const mockUpgrades = [
  { id: "combo", cat: "combos", name: "Combo Multi Assistência", tag: "Quatro assistências num só plano", price: "R$ 99,90", icon: "layers", items: ["Assistência Funeral Nacional para o titular + 3 dependentes", "Bom Med: telemedicina 24h para o titular + 3 dependentes", "Bom Pet: cremação individual e telemedicina veterinária para 1 pet (até 10 anos e 40 kg)", "Bom Auto: assistência 24h com reboque de 100 km"], note: "Vidas abaixo de 70 anos. Carência da assistência funeral: 100 dias (morte natural) e 24 horas (acidental). Vigência de 48 meses." },
  { id: "total", cat: "familia", name: "BD Família TOTAL+", tag: "Upgrade disponível", price: "R$ 139,90", icon: "heart-handshake", items: ["Cremação e coroa de flores já inclusas", "Telemedicina Bom Med para o titular + todos os dependentes", "Translado do corpo de 300 km (ida e volta)", "Cartão auxílio-alimentação de R$ 120,00 por 6 meses"], note: "Titular e cônjuge até 70 anos; filhos, pais e sogros sem limite de idade. Vigência de 48 meses." },
  { id: "pet", cat: "pet", name: "Bom Pet", tag: "Proteção para o seu pet", price: "R$ 59,90", icon: "dog", items: ["Cremação individual do pet, com urna de cinzas e ata", "Telemedicina veterinária 24 horas ilimitada", "Consultas veterinárias presenciais por R$ 75,00 (rede premium)", "Até 3 pets no mesmo plano"], note: "Carência de 30 dias para a telemedicina e de 90 dias para a cremação. Vigência de 48 meses." },
  { id: "auto", cat: "veiculo", name: "Bom Auto Ultra", tag: "Assistência veicular completa", price: "R$ 99,00", icon: "car", items: ["Reboque de 500 km (ida e volta) e 12 acionamentos por vigência", "Carro reserva: até 5 dias por colisão e até 7 por roubo ou furto", "Rastreador com aplicativo e seguros de R$ 50 mil (danos materiais) e R$ 100 mil (danos corporais) a terceiros", "Sem franquia nos acionamentos e sem perfil de condutor"], note: "Carência inicial de 30 dias. Vigência de 12 meses. Não atende van, ônibus e caminhão." },
];

export const mockBeneficiaries = [
  { id: "fernando", name: "Fernando Ernerto", role: "Titular", number: "BP-248197-22", benefitCode: "BP 9284 7712", cpf: "529.982.247-25", birth: "12/04/1972", initials: "FE", detail: "Titular" },
  { id: "joao", name: "João da Silva", role: "Cônjuge", number: "BP-248197-23", benefitCode: "BP 9284 7713", cpf: "248.438.034-80", birth: "14/02/1976", initials: "JS", detail: "Cônjuge" },
  { id: "ana", name: "Ana da Silva", role: "Filha", number: "BP-248197-24", benefitCode: "BP 9284 7714", cpf: "390.533.447-05", birth: "22/07/2009", initials: "AS", detail: "Filha • 17 anos", accessCode: "DEP-4821" },
  { id: "lucas", name: "Lucas da Silva", role: "Filho", number: "BP-248197-25", benefitCode: "BP 9284 7715", cpf: "153.509.460-56", birth: "05/03/2014", initials: "LS", detail: "Filho • 12 anos", missing: "RG" },
];

export const mockBilling = {
  current: {
    month: "DEZEMBRO 2026",
    dueDate: "10/12/2026",
    dueDateISO: "2026-12-10",
    dueShort: "10 DEZ",
    daysUntilDue: 10,
    amount: "R$ 250,00",
    // Dados fictícios, mas com DVs e fator de vencimento válidos (FEBRABAN, fator 1656 = 10/12/2026).
    barcode: "23793.81284 60082.118500 40749.510091 3 16560000025000",
    barcodeDigits: "23793812846008211850040749510091316560000025000",
    // BR Code estruturalmente válido (CRC16 correto) com chave aleatória inexistente.
    pixCode: "00020126580014br.gov.bcb.pix01365f8e2b7a-1c4d-4e9a-9b3f-0d6c2a8e4b715204000053039865406250.005802BR5916GRUPO BOM PASTOR6007BARUERI62130509BP2026DEZ6304BCF4",
  },
  // Mensalidades de 2026 em diante (demonstração). Dia de vencimento fixo: 10.
  monthly: 250,
  firstMonth: "2026-01",
  months: 15,
  paidMethods: ["Pix", "Boleto", "Pix", "Débito automático"],
  // Declaração para o IRPF por ano-calendário.
  irpf: { 2025: 2868, 2024: 2628 },
  paid: [
    { month: "NOV 2026", amount: "R$ 250,00", paidAt: "08/11", method: "Pix" },
    { month: "OUT 2026", amount: "R$ 250,00", paidAt: "07/10", method: "Boleto" },
    { month: "SET 2026", amount: "R$ 250,00", paidAt: "09/09", method: "Pix" },
  ],
  yearSummary: { year: 2026, payments: 11, total: "R$ 2.750,00", period: "Janeiro a novembro" },
};

export const mockCommunications = [
  { category: "financeiro", unread: true, label: "FINANCEIRO", title: "Fatura de dezembro disponível", message: "Sua mensalidade de R$ 250,00 vence em 10/12. Pague por Pix ou boleto.", time: "há 2h", route: "financeiro" },
  { category: "bommed", unread: true, label: "BOMMED", title: "Nova guia autorizada", message: "Guia médica autorizada para Dr. Paulo Andrade.", time: "ontem", route: "bommed" },
  { category: "notice", unread: false, label: "CADASTRO", title: "Telefone confirmado", message: "Seu novo telefone foi verificado com sucesso.", time: "2 dias" },
  { category: "notice", unread: false, label: "COMUNICADO", title: "Novo benefício disponível", message: "Conheça as novas vantagens para titulares.", time: "5 dias", route: "planos" },
  { category: "notice", unread: false, label: "NOVIDADE", title: "Novo app da Área do Cliente", message: "Entrar ficou mais fácil: só o CPF, e você pode confiar no seu aparelho por 30 dias.", time: "1 semana" },
];

export const mockGuides = [
  { date: "18 SET", specialty: "Cardiologia", professional: "Dr. Paulo Andrade", id: "BP-2026-0918", beneficiary: "Fernando Ernerto", discount: "35%" },
  { date: "03 SET", specialty: "Clínico geral", professional: "Dra. Lúcia Mendes", id: "BP-2026-0903", beneficiary: "Fernando Ernerto", discount: "30%" },
  { date: "22 AGO", specialty: "Exame laboratorial", professional: "Lab Bom Pastor", id: "BP-2026-0822", beneficiary: "Fernando Ernerto", discount: "25%" },
];

// Catálogo da rede BomMed por tipo de atendimento (dados de demonstração).
export const mockGuideCatalog = [
  { category: "Consulta", specialty: "Cardiologia" },
  { category: "Consulta", specialty: "Cardiologia", professional: "Dr. Paulo Andrade" },
  { category: "Consulta", specialty: "Clínico geral" },
  { category: "Consulta", specialty: "Clínico geral", professional: "Dra. Lúcia Mendes" },
  { category: "Consulta", specialty: "Dermatologia" },
  { category: "Consulta", specialty: "Pediatria" },
  { category: "Exames", specialty: "Exame laboratorial", professional: "Lab Bom Pastor" },
  { category: "Exames", specialty: "Hemograma completo" },
  { category: "Exames", specialty: "Ultrassonografia" },
  { category: "Exames", specialty: "Raio-X" },
  { category: "Terapias", specialty: "Fisioterapia" },
  { category: "Terapias", specialty: "Psicologia" },
  { category: "Terapias", specialty: "Fonoaudiologia" },
  { category: "Terapias", specialty: "Nutrição" },
  { category: "Procedimentos", specialty: "Pequenos procedimentos ambulatoriais" },
  { category: "Procedimentos", specialty: "Vacinação" },
  { category: "Procedimentos", specialty: "Endoscopia" },
  { category: "Outros", specialty: "Odontologia" },
  { category: "Outros", specialty: "Óptica" },
  { category: "Outros", specialty: "Farmácia" },
];

export const mockAppData = {
  customer: mockCustomer,
  plan: mockPlan,
  beneficiaries: mockBeneficiaries,
  upgrades: mockUpgrades,
  // Benefícios ativos do plano (Início). "available" = não contratados, levam ao upgrade.
  benefits: {
    active: [
      { id: "funeral", name: "Assistência funeral familiar", text: "Titular e 3 dependentes, com cremação e coroa de flores inclusas.", meta: "4 vidas protegidas", icon: "heart-handshake", tone: "cremacao", action: "Ver coberturas", route: "plano", target: "plan-coverages" },
      { id: "bommed", name: "BomMed", text: "Telemedicina 24h e até 35% de desconto em consultas e exames.", meta: "3 guias emitidas em 2026", icon: "heart-pulse", tone: "med", action: "Emitir guia", route: "bommed" },
      { id: "parceiros", name: "Rede de parceiros", text: "Descontos em farmácias, óticas e laboratórios com a carteirinha.", meta: "Carteirinha digital ativa", icon: "credit-card", tone: "auto", action: "Ver carteirinha", route: "carteirinha" },
      { id: "translado", name: "Translado de 300 km", text: "Translado do corpo de até 300 km, ida e volta, sem custo extra.", meta: "Incluso no plano", icon: "car", tone: "corp", action: "Ver coberturas", route: "plano", target: "plan-coverages" },
      { id: "instituto", name: "Instituto do Luto", text: "Acolhimento e apoio psicológico para toda a família.", meta: "Atendimento em até 24h", icon: "users", tone: "descanso", action: "Pedir apoio", route: "instituto" },
    ],
    available: [
      { id: "pet", name: "BomPet", text: "Cremação e telemedicina veterinária", price: "R$ 59,90/mês", icon: "dog", tone: "pet" },
      { id: "auto", name: "Bom Auto Ultra", text: "Reboque de 500 km e carro reserva", price: "R$ 99,00/mês", icon: "car", tone: "auto" },
    ],
  },
  // "Acionar agora" (Início): serviços de emergência 24h. Telefone único da central até o cliente definir a regra por serviço.
  emergencyServices: [
    { id: "funeral", name: "Funeral Familiar", text: "Falecimento de titular ou dependente. Cuidamos de tudo com você.", icon: "heart-handshake", tone: "cremacao", kind: "call", label: "Ligar agora" },
    { id: "funeral-pet", name: "Funeral Pet", text: "Despedida e cremação do seu pet, com respeito.", icon: "dog", tone: "pet", kind: "call", label: "Ligar agora" },
    { id: "tele-pet", name: "Telemedicina Pet", text: "Veterinário por vídeo, a qualquer hora.", icon: "video", tone: "pet", kind: "video", label: "Iniciar consulta" },
    { id: "tele", name: "Telemedicina", text: "Médico por vídeo 24h para você e seus dependentes.", icon: "heart-pulse", tone: "med", kind: "video", label: "Iniciar consulta" },
    { id: "auto", name: "Assistência Veicular", text: "Reboque, pane, chaveiro e troca de pneu.", icon: "car", tone: "auto", kind: "call", label: "Pedir socorro" },
  ],
  // Central de Acionamento: catálogo oficial do staging (19 serviços, telefones como no sistema atual).
  // action: call (tel) | whatsapp | video | route | link | soon
  serviceCategories: [
    { id: "funeral", name: "Assistência funeral", text: "Amparo imediato para a família, a qualquer hora.", tone: "cremacao", icon: "heart-handshake" },
    { id: "saude", name: "Saúde & Bom Med", text: "Consultas, exames, guias e orientação médica.", tone: "med", icon: "heart-pulse" },
    { id: "pet", name: "Pet & Veterinária", text: "Cuidado e amparo para o seu animal.", tone: "pet", icon: "dog" },
    { id: "auto", name: "Auto & Seguros", text: "Guincho, socorro mecânico e sinistro.", tone: "auto", icon: "car" },
    { id: "clube", name: "Clube & Descontos", text: "Vantagens em lojas e parceiros do Grupo.", tone: "corp", icon: "credit-card" },
    { id: "institucional", name: "Institucional", text: "Unidades, consultores e canais oficiais.", tone: "descanso", icon: "building-2" },
  ],
  services: [
    { cat: "funeral", name: "Assistência Funeral Familiar", text: "Plantão 24 horas para acionar o serviço funeral e receber orientação imediata.", action: "call", phone: "0800 940 3227", label: "Falar com o plantão 24h", h24: true, keys: "obito morte falecimento velorio enterro" },
    { cat: "saude", name: "Telemedicina Humana Bom Med", text: "Consulta médica online por vídeo ou áudio, sem sair de casa.", action: "video", label: "Acessar telemedicina", keys: "medico consulta video online" },
    { cat: "saude", name: "Agendar Consulta Presencial", text: "Marque atendimento presencial nas clínicas da rede Bom Med.", action: "whatsapp", phone: "(19) 97103-2584", label: "Agendar no WhatsApp", keys: "clinica medico especialista" },
    { cat: "saude", name: "Agendar Check-up Anual", text: "Bateria de exames preventivos do seu plano, agendada em um só contato.", action: "whatsapp", phone: "(19) 97103-2584", label: "Agendar check-up", keys: "exames preventivo checkup" },
    { cat: "saude", name: "Emissão de Guias", text: "Peça a guia médica ou odontológica para consultas e exames.", action: "route", route: "bommed", label: "Emitir guia no app", phone: "0800 950 1010", keys: "guia consulta exame" },
    { cat: "saude", name: "Descontos em Consultas e Exames", text: "Consulte os valores reduzidos na rede credenciada de parceiros.", action: "route", route: "rede", label: "Buscar na rede", phone: "(19) 99657-8145", keys: "tabela preco desconto laboratorio" },
    { cat: "saude", name: "Farmácia de Manipulação Bom Med", text: "Benefício em medicamentos manipulados junto à parceira Nicpharma.", action: "whatsapp", phone: "(19) 99980-3505", label: "Falar com a farmácia", keys: "remedio medicamento manipulado" },
    { cat: "saude", name: "Materiais de Reabilitação", text: "Empréstimo de cadeira de rodas, muletas, andadores e afins.", action: "call", phone: "0800 950 1010", label: "Solicitar materiais", keys: "cadeira de rodas muleta andador" },
    { cat: "saude", name: "Orientação Médica por Telefone", text: "Triagem e orientação com profissional de saúde, a qualquer hora.", action: "call", phone: "0800 940 3227", label: "Ligar para médico 24h", h24: true, keys: "medico febre dor triagem" },
    { cat: "saude", name: "Odontologia de Urgência 24h", text: "Plantão odontológico para dor aguda, trauma e emergências da boca.", action: "call", phone: "0800 940 3227", label: "Plantão odonto 24h", h24: true, keys: "dentista dente dor odonto" },
    { cat: "pet", name: "Telemedicina Veterinária Bom Pet", text: "Teleatendimento veterinário online para o seu animal de estimação.", action: "video", label: "Acessar Bom Pet", keys: "veterinario cachorro gato" },
    { cat: "pet", name: "Assistência Funeral Pet", text: "Amparo e providências para a despedida do seu animal, a qualquer hora.", action: "call", phone: "0800 940 3227", label: "Ligar 0800 (24h)", h24: true, keys: "cachorro gato animal morte cremacao" },
    { cat: "auto", name: "Assistência Veicular Bom Auto", text: "Guincho, socorro mecânico e chaveiro na estrada ou na cidade.", action: "call", phone: "0800 940 3227", label: "Chamar guincho (24h)", h24: true, keys: "guincho reboque pneu furado estepe pane seca bateria chaveiro carro moto acidente quebrou" },
    { cat: "auto", name: "Seguro e Sinistro BomSeg", text: "Abra o aviso de sinistro e acompanhe o andamento com a equipe BomSeg.", action: "whatsapp", phone: "(19) 97103-2584", label: "Abrir sinistro", keys: "seguro batida acidente roubo" },
    { cat: "clube", name: "Clube de Descontos Grandes Marcas", text: "Convênios e descontos em lojas e e-commerces parceiros do Grupo.", action: "soon", label: "Acessar clube", keys: "loja desconto compras" },
    { cat: "clube", name: "Meu Legado", text: "Plataforma parceira para registrar e organizar suas vontades e memórias.", action: "soon", label: "Cadastrar no Meu Legado", keys: "testamento memorias heranca" },
    { cat: "institucional", name: "Nossas Unidades", text: "Endereços de agências, clínicas, velórios e cemitérios do Grupo.", action: "soon", label: "Ver unidades", keys: "endereco agencia velorio cemiterio" },
    { cat: "institucional", name: "Contratar Plano", text: "Conheça e peça a contratação de planos do Grupo.", action: "route", route: "planos", label: "Ver planos", keys: "consultor comprar plano" },
    { cat: "institucional", name: "Canal Oficial no YouTube", text: "Conteúdo institucional e homenagens do Grupo Bom Pastor.", action: "link", url: "https://www.youtube.com/channel/UCD11pddBKi34LE-XEOJMUbg", label: "Acessar YouTube", keys: "video homenagem" },
  ],
  // Rede credenciada BomMed (demonstração). specialties usam os nomes do catálogo de guias.
  network: [
    { name: "Clínica Alphaville Saúde", type: "Clínica", state: "SP", city: "Barueri", district: "Alphaville", address: "Al. Araguaia, 933", phone: "(11) 4191-2200", discount: "35%", specialties: ["Clínico geral", "Cardiologia", "Dermatologia", "Pediatria"] },
    { name: "Lab Bom Pastor · Alphaville", type: "Laboratório", state: "SP", city: "Barueri", district: "Alphaville", address: "Av. Yojiro Takaoka, 4384", phone: "(11) 4195-1100", discount: "25%", specialties: ["Exame laboratorial", "Hemograma completo", "Ultrassonografia", "Raio-X"] },
    { name: "Fisio Barueri", type: "Terapias", state: "SP", city: "Barueri", district: "Centro", address: "R. Campos Sales, 210", phone: "(11) 4198-3030", discount: "30%", specialties: ["Fisioterapia", "Fonoaudiologia", "Nutrição"] },
    { name: "Sorriso Barueri Odontologia", type: "Odontologia", state: "SP", city: "Barueri", district: "Jardim São Pedro", address: "R. Duque de Caxias, 75", phone: "(11) 4161-0909", discount: "30%", specialties: ["Odontologia"] },
    { name: "Ótica Visão Barueri", type: "Óptica", state: "SP", city: "Barueri", district: "Centro", address: "R. Anhanguera, 120", phone: "(11) 4198-7777", discount: "20%", specialties: ["Óptica"] },
    { name: "Clínica Vida Plena", type: "Clínica", state: "SP", city: "São Paulo", district: "Bela Vista", address: "Av. Paulista, 1500", phone: "(11) 3251-4000", discount: "35%", specialties: ["Dermatologia", "Clínico geral", "Psicologia", "Pequenos procedimentos ambulatoriais"] },
    { name: "Lab Bom Pastor · Unidade Centro", type: "Laboratório", state: "SP", city: "São Paulo", district: "Consolação", address: "R. Augusta, 320", phone: "(11) 3120-5500", discount: "25%", specialties: ["Exame laboratorial", "Hemograma completo", "Endoscopia", "Ultrassonografia"] },
    { name: "Centro de Vacinação Paulista", type: "Clínica", state: "SP", city: "São Paulo", district: "Paraíso", address: "R. Vergueiro, 1800", phone: "(11) 3051-8080", discount: "20%", specialties: ["Vacinação"] },
    { name: "Instituto do Coração Limeira", type: "Clínica", state: "SP", city: "Limeira", district: "Centro", address: "R. Barão de Cascalho, 210", phone: "(19) 3441-2020", discount: "35%", specialties: ["Cardiologia", "Clínico geral"] },
    { name: "Clínica Bom Pastor", type: "Clínica", state: "SP", city: "Limeira", district: "Vila Camargo", address: "Av. Campinas, 88", phone: "(19) 3451-1010", discount: "30%", specialties: ["Clínico geral", "Pediatria", "Psicologia"] },
    { name: "Clínica Pequenos Passos", type: "Clínica", state: "SP", city: "Limeira", district: "Centro", address: "R. Tiradentes, 45", phone: "(19) 3442-6060", discount: "35%", specialties: ["Pediatria", "Vacinação"] },
    { name: "Studio Movimento", type: "Terapias", state: "SP", city: "Limeira", district: "Centro", address: "R. Sete de Setembro, 900", phone: "(19) 3443-9090", discount: "30%", specialties: ["Fisioterapia"] },
    { name: "Centro Médico Cambuí", type: "Clínica", state: "SP", city: "Campinas", district: "Cambuí", address: "R. Maria Monteiro, 790", phone: "(19) 3255-4400", discount: "35%", specialties: ["Cardiologia", "Dermatologia", "Clínico geral"] },
    { name: "Imagem Campinas", type: "Laboratório", state: "SP", city: "Campinas", district: "Centro", address: "Av. Francisco Glicério, 1200", phone: "(19) 3232-1212", discount: "25%", specialties: ["Ultrassonografia", "Raio-X", "Endoscopia"] },
    { name: "Clínica Batel", type: "Clínica", state: "PR", city: "Curitiba", district: "Batel", address: "Av. do Batel, 1550", phone: "(41) 3342-1000", discount: "35%", specialties: ["Clínico geral", "Cardiologia", "Pediatria"] },
    { name: "Lab Bom Pastor · Curitiba", type: "Laboratório", state: "PR", city: "Curitiba", district: "Centro", address: "R. XV de Novembro, 600", phone: "(41) 3223-5500", discount: "25%", specialties: ["Exame laboratorial", "Hemograma completo", "Raio-X"] },
  ],
  // Vitrine "Planos e benefícios": 9 planos do staging (tabela de vendas 2026, atualizada em 28/09/2026).
  plansCatalog: [
    { id: "essencial", cat: "funeral", catName: "Assistência funeral", name: "BD Essencial", text: "Até 10 dependentes, sem grau de parentesco, com valor por faixa etária.", from: true, price: "R$ 19,90", note: "Titular de 18 a 50 anos. Valor por faixa etária.", items: ["Assistência Funeral Nacional", "Até 10 dependentes, sem grau de parentesco", "Translado do corpo de 100 km (ida e volta)"], options: ["Titular de 18 a 50 anos (a partir de R$ 19,90)", "Titular de 51 a 65 anos", "Titular acima de 66 anos"] },
    { id: "familia1", cat: "funeral", catName: "Assistência funeral", tag: "Amparo familiar + telessaúde", name: "BD Família I", text: "Titular, cônjuge, filhos, pais e sogros, com telemedicina Bom Med inclusa.", price: "R$ 79,90", note: "R$ 89,90/mês em Campinas e nos demais municípios do país.", items: ["Assistência Funeral Nacional", "Telemedicina Bom Med para o titular + 3 dependentes", "Pais e sogros sem limite de idade"] },
    { id: "total", cat: "funeral", catName: "Assistência funeral", tag: "O mais completo", name: "BD Família TOTAL+", text: "Cremação e coroa de flores já inclusas, 300 km de translado e telemedicina para todos.", price: "R$ 139,90", items: ["Cremação e coroa de flores já inclusas", "Translado do corpo de 300 km (ida e volta)", "Telemedicina Bom Med para o titular + todos os dependentes"] },
    { id: "bommed", cat: "saude", catName: "Saúde & telemedicina", name: "Bom Med", text: "Telemedicina 24h ilimitada e consultas presenciais por R$ 75,00.", price: "R$ 59,90", items: ["Telemedicina 24h ilimitada com clínico geral", "Especialistas por agendamento e orientação médica 24h", "Consultas presenciais por R$ 75,00"], options: ["Individual", "Familiar"] },
    { id: "pet", cat: "pet", catName: "Pet", name: "Bom Pet", text: "Assistência e cremação individual 24h, com telemedicina veterinária ilimitada.", price: "R$ 59,90", note: "Até 3 pets · R$ 6,00/mês por pet extra (até 3 pets extras).", items: ["Cremação individual do pet, com remoção 24h", "Telemedicina veterinária 24h ilimitada", "Até 3 pets no mesmo plano"] },
    { id: "auto", cat: "auto", catName: "Veicular", name: "Bom Auto", text: "Assistência veicular 24 horas por dia, em todo o território nacional.", from: true, price: "R$ 29,90", note: "Para clientes Bom Pastor · R$ 39,90/mês para não clientes.", items: ["Assistência veicular 24h em todo o país", "Reboque de 100 km (300 km no Bom Auto Plus, a partir de 12/12)", "Sem franquia e sem perfil de condutor"], options: ["Bom Auto (reboque de 100 km)", "Bom Auto Plus (reboque de 300 km, a partir de 12/12)"] },
    { id: "cremacao", cat: "outros", catName: "Outros serviços", name: "Cremação", text: "Crematórios próprios em Limeira (SP) e Campinas (SP).", price: "Sob consulta", items: ["Crematórios próprios em Limeira e Campinas", "Salas cerimoniais climatizadas", "Evita a compra e a manutenção de jazigo"] },
    { id: "corp", cat: "outros", catName: "Outros serviços", name: "BomCorp", text: "Multiassistência corporativa para empresas, com gerente de conta dedicado.", price: "Sob consulta", items: ["Assistência funeral e telemedicina para funcionários", "Gerente de conta dedicado", "4 níveis modulares ou plano sob medida"] },
    { id: "legado", cat: "outros", catName: "Outros serviços", name: "Meu Legado", text: "Planejamento sucessório, inventário em cartório e memória digital.", price: "Sob consulta", items: ["Inventário extrajudicial em cartório", "Planejamento sucessório em vida", "Cofre de memórias digitais"] },
  ],
  // Meu Cadastro › Histórico de acessos (demonstração).
  accessHistory: [
    { when: "Hoje, 17:32", device: "Safari no iPhone", place: "Barueri, SP", how: "Senha + aparelho confiável", current: true },
    { when: "Hoje, 09:14", device: "Chrome no Windows", place: "Barueri, SP", how: "Senha + código por SMS" },
    { when: "27/11/2026, 22:41", device: "Safari no iPhone", place: "Barueri, SP", how: "Biometria" },
    { when: "24/11/2026, 08:03", device: "Chrome no Android", place: "Campinas, SP", how: "Senha + código por SMS" },
    { when: "18/11/2026, 19:27", device: "Chrome no Windows", place: "Barueri, SP", how: "Senha + código por SMS" },
  ],
  // Meu Cadastro › Segurança › Privacidade (LGPD). Versões como no sistema atual.
  consents: [
    { id: "biometria", title: "Verificação de identidade por biometria facial", version: "2026-09", optional: true, on: false, text: "Para conferir sua identidade, comparamos a foto do seu documento com uma selfie. Biometria é dado pessoal sensível (LGPD, art. 5º, II) e depende do seu consentimento. As imagens não ficam guardadas. Você pode revogar quando quiser, sem afetar o contrato." },
    { id: "marketing", title: "Novidades e campanhas por e-mail e WhatsApp", version: "2026-09", optional: true, on: false, text: "Autorização opcional para receber novidades, campanhas e ofertas do Grupo Bom Pastor. Recusar não afeta seu plano nem o atendimento. Avisos do contrato (vencimento, cobrança, situação) continuam chegando." },
    { id: "privacidade", title: "Aviso de Privacidade", version: "2026-09", optional: false, on: true, text: "Usamos CPF, nome, nascimento, endereço, telefone e e-mail para identificar você, cumprir o contrato, emitir cobrança e atender. Base legal: execução do contrato e obrigações legais (LGPD, art. 7º, II e V)." },
    { id: "termos", title: "Termos de Uso do app", version: "2026-09", optional: false, on: true, text: "Você é responsável por manter sua senha e seus códigos de acesso em sigilo. O app não substitui os canais oficiais nem os prazos do contrato." },
  ],
  // Central de Ajuda (conteúdo do sistema atual, com "Me mostre no app" apontando para as telas da V2).
  helpTutorials: [
    { id: "pagar", title: "Como pagar minha fatura", text: "Boleto, Pix e 2ª via, sem sair de casa.", minutes: 2, route: "financeiro", target: "[data-invoice]", steps: ["Abra Financeiro no menu.", "Na fatura em destaque, toque em \"Copiar código Pix\" ou em \"2ª via boleto\".", "Cole o código no app do seu banco e confirme.", "Pelo Pix a baixa é na hora. Pelo boleto, em até 2 dias úteis."] },
    { id: "guia", title: "Como emitir uma guia médica", text: "Ache um médico da rede e tire a guia na hora.", minutes: 3, route: "bommed", target: "[data-guide-flow]", steps: ["Abra Guias e atendimentos.", "Escolha consulta, exame ou terapia e busque a especialidade.", "Confira para quem é a guia e o local.", "Toque em \"Emitir guia\" e apresente no atendimento."] },
    { id: "carteirinha", title: "Como mostrar a carteirinha", text: "Na tela do celular, pelo WhatsApp ou no papel.", minutes: 1, route: "carteirinha", target: ".wallet-card", steps: ["Abra Carteirinha.", "Escolha de quem é a carteirinha.", "Mostre o QR ou o código do benefício ao parceiro.", "Se precisar, envie pelo WhatsApp ou imprima."] },
    { id: "chamado", title: "Como abrir um chamado", text: "Faça um pedido para a nossa equipe e acompanhe.", minutes: 2, route: "chamados", target: "[data-ticket-new]", steps: ["Abra Meus chamados.", "Toque em \"Abrir chamado\" e escolha o assunto.", "Escreva o que você precisa e envie.", "Acompanhe as respostas na linha do tempo do chamado."] },
    { id: "dependente", title: "Como atualizar um dependente", text: "Corrija nome, CPF, telefone ou e-mail de quem está no plano.", minutes: 2, route: "cadastro", target: "#cad-panel-dependentes", steps: ["Abra Meu cadastro.", "Toque na aba Dependentes e códigos.", "No dependente, toque em \"Atualizar informações\".", "Confira os dados e salve."] },
    { id: "codigo", title: "Como o meu dependente entra no app", text: "Gere o código de acesso para ele.", minutes: 2, route: "cadastro", target: "#cad-panel-dependentes .cad-dep", steps: ["Abra Meu cadastro › Dependentes e códigos.", "No dependente, toque em \"Gerar código de acesso\".", "Envie o código para ele. Vale por 24 horas.", "Na entrada do app, ele digita o CPF dele e o código."] },
    { id: "primeiro", title: "Primeiro acesso: criar a senha", text: "Para o titular que ainda não tem senha.", minutes: 3, steps: ["Na entrada do app, digite seu CPF.", "Confirme sua data de nascimento.", "Digite o código que chega por SMS.", "Crie sua senha e aceite os termos."] },
    { id: "urgente", title: "Como pedir ajuda urgente", text: "Plantão 24 horas, guincho e assistência funeral.", minutes: 1, route: "acionamento", target: ".sos-central", steps: ["Abra Serviços 24h no menu.", "Ligue grátis para 0800 940 3227, a qualquer hora.", "Ou busque o serviço pelo que aconteceu, por exemplo \"pneu furado\".", "Em risco de vida, ligue 192 (SAMU)."] },
    { id: "letra", title: "Como deixar a letra maior", text: "Letra, cores e botões do seu jeito.", minutes: 1, target: "[data-accessibility-button]", steps: ["Toque no botão de acessibilidade, ao lado da sua foto.", "Use A+ para aumentar a letra.", "A escolha fica salva neste aparelho."] },
  ],
  helpVideos: [
    { group: "Entrar no app", title: "Primeiro acesso: criar a senha", time: "1 min 34 s" },
    { group: "Entrar no app", title: "Entrar no app", time: "55 s" },
    { group: "Entrar no app", title: "Esqueci minha senha", time: "1 min 12 s" },
    { group: "Entrar no app", title: "Código e entrada do dependente", time: "1 min 45 s" },
    { group: "Área do cliente", title: "Tela Início e menu", time: "1 min 17 s" },
    { group: "Área do cliente", title: "Meu Plano e Carteirinha", time: "1 min 5 s" },
    { group: "Área do cliente", title: "Financeiro: pagar o boleto", time: "1 min" },
    { group: "Área do cliente", title: "Rede credenciada e guias", time: "57 s" },
    { group: "Área do cliente", title: "Serviços 24h e chamados", time: "1 min 7 s" },
    { group: "Área do cliente", title: "Planos e benefícios", time: "43 s" },
    { group: "Área do cliente", title: "Meu cadastro", time: "53 s" },
    { group: "Área do cliente", title: "Novidades, Ajuda e Acolhimento", time: "1 min 38 s" },
  ],
  helpFaq: [
    { q: "Como eu pago minha fatura?", a: "Em Financeiro, na fatura em destaque: copie o código Pix ou baixe a 2ª via do boleto. Parcelas atrasadas já mostram o valor com multa e juros. Parcelas expiradas têm o botão \"Gerar boleto atualizado\"." },
    { q: "Como funciona a carteirinha digital?", a: "Em Carteirinha, escolha de quem é e mostre o QR ou o código do benefício ao parceiro. O QR vale 7 dias e você gera outro quando quiser. Dá para enviar pelo WhatsApp ou imprimir." },
    { q: "Como incluo ou atualizo um dependente?", a: "Em Meu cadastro › Dependentes e códigos. Atualizar telefone e e-mail é na hora. Incluir ou retirar alguém vira um chamado para a nossa equipe, e você acompanha em Meus chamados." },
    { q: "Meu dependente não tem senha. Como ele acessa?", a: "Ele não precisa de senha: gere um código de acesso em Meu cadastro › Dependentes e códigos. Na entrada do app, ele digita o CPF dele e o código, que vale por 24 horas." },
    { q: "Esqueci minha senha. O que eu faço?", a: "Na entrada do app, digite seu CPF e toque em \"Esqueci minha senha\". Enviamos um código por SMS ou e-mail e você cria uma senha nova." },
    { q: "Como funciona a rede credenciada (Bom Med)?", a: "Em Rede credenciada, escolha estado, cidade e especialidade, ou peça para o assistente: \"dentista perto de casa\". Toque em \"Emitir guia\" no local escolhido e apresente a guia no atendimento." },
    { q: "Como abro um chamado e acompanho?", a: "Em Meus chamados, toque em \"Abrir chamado\". Cada chamado tem protocolo e linha do tempo com as respostas. Pedidos feitos por telefone ou no balcão também aparecem lá." },
    { q: "Como faço a troca de titularidade do plano?", a: "Em Meu cadastro › Dados e cobrança › Outras solicitações, toque em \"Trocar o titular do plano\". A nossa equipe entra em contato para conferir os documentos." },
    { q: "Meus dados estão errados. Como corrijo?", a: "Em Meu cadastro › Dados e cobrança, corrija nome, endereço e CEP e salve. Contatos (e-mail e telefone) você confirma por código na mesma tela." },
  ],
  // Bom Corp (painel do gestor): empresa, contratos e colaboradores (demonstração).
  company: {
    name: "Empresa Demo Ltda", cnpj: "11.222.333/0001-81", manager: "Camila Torres", managerPhone: "(19) 3451-2200",
    contracts: [{ id: "CT-1021", name: "Bom Corp Essencial", perLife: 18.9 }, { id: "CT-2041", name: "Bom Corp Saúde", perLife: 39.9 }],
    invoice: { month: "Dezembro 2026", due: "10/12/2026" },
  },
  employees: [
    {"id": "c1", "name": "Ana Souza", "email": "ana.souza@empresademo.com.br", "cpf": "123.456.789-09", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 2, "since": "03/2024"},
    {"id": "c2", "name": "Carlos Mendes", "email": "carlos.mendes@empresademo.com.br", "cpf": "353.798.388-39", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "07/2024"},
    {"id": "c3", "name": "Júlia Rocha", "email": "julia.rocha@empresademo.com.br", "cpf": "", "contract": "CT-1021", "status": "semcpf", "addedThisMonth": true, "dependents": 0, "since": "11/2026"},
    {"id": "c4", "name": "Paula Rocha", "email": "paula.rocha@empresademo.com.br", "cpf": "111.444.777-35", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 3, "since": "09/2025"},
    {"id": "c5", "name": "Marcos Vieira", "email": "marcos.vieira@empresademo.com.br", "cpf": "", "contract": "CT-2041", "status": "semcpf", "addedThisMonth": false, "dependents": 1, "since": "05/2023"},
    {"id": "c6", "name": "Renata Lima", "email": "renata.lima@empresademo.com.br", "cpf": "248.438.034-80", "contract": "CT-1021", "status": "ativo", "addedThisMonth": true, "dependents": 0, "since": "11/2026"},
    {"id": "c7", "name": "Tiago Alves", "email": "tiago.alves@empresademo.com.br", "cpf": "390.533.447-05", "contract": "CT-2041", "status": "ativo", "addedThisMonth": true, "dependents": 2, "since": "11/2026"},
    {"id": "c8", "name": "Beatriz Nunes", "email": "beatriz.nunes@empresademo.com.br", "cpf": "153.509.460-56", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "07/2024"},
    {"id": "c9", "name": "Eduardo Prado", "email": "eduardo.prado@empresademo.com.br", "cpf": "529.982.247-25", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 0, "since": "01/2025"},
    {"id": "c10", "name": "Fernanda Costa", "email": "fernanda.costa@empresademo.com.br", "cpf": "714.602.380-01", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 2, "since": "09/2025"},
    {"id": "c11", "name": "Gustavo Ramos", "email": "gustavo.ramos@empresademo.com.br", "cpf": "862.191.340-43", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "05/2023"},
    {"id": "c12", "name": "Helena Duarte", "email": "helena.duarte@empresademo.com.br", "cpf": "935.411.347-80", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 0, "since": "02/2024"},
    {"id": "c13", "name": "Igor Martins", "email": "igor.martins@empresademo.com.br", "cpf": "028.462.960-68", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 3, "since": "03/2024"},
    {"id": "c14", "name": "Juliana Freitas", "email": "juliana.freitas@empresademo.com.br", "cpf": "455.893.870-36", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "07/2024"},
    {"id": "c15", "name": "Leonardo Batista", "email": "leonardo.batista@empresademo.com.br", "cpf": "610.337.560-30", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 0, "since": "01/2025"},
    {"id": "c16", "name": "Mariana Teixeira", "email": "mariana.teixeira@empresademo.com.br", "cpf": "374.125.680-95", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 2, "since": "09/2025"},
    {"id": "c17", "name": "Nicolas Pereira", "email": "nicolas.pereira@empresademo.com.br", "cpf": "813.270.050-04", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "05/2023"},
    {"id": "c18", "name": "Olívia Cardoso", "email": "olivia.cardoso@empresademo.com.br", "cpf": "262.548.870-49", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 0, "since": "02/2024"},
    {"id": "c19", "name": "Pedro Henrique Lopes", "email": "pedro.lopes@empresademo.com.br", "cpf": "097.586.640-90", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 2, "since": "03/2024"},
    {"id": "c20", "name": "Rafaela Monteiro", "email": "rafaela.monteiro@empresademo.com.br", "cpf": "541.903.170-27", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "07/2024"},
    {"id": "c21", "name": "Sérgio Antunes", "email": "sergio.antunes@empresademo.com.br", "cpf": "689.144.820-63", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 0, "since": "01/2025"},
    {"id": "c22", "name": "Tatiane Gomes", "email": "tatiane.gomes@empresademo.com.br", "cpf": "317.250.430-14", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "09/2025"},
    {"id": "c23", "name": "Vinícius Barros", "email": "vinicius.barros@empresademo.com.br", "cpf": "926.471.810-52", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 2, "since": "05/2023"},
    {"id": "c24", "name": "Yasmin Correia", "email": "yasmin.correia@empresademo.com.br", "cpf": "180.632.950-88", "contract": "CT-2041", "status": "ativo", "addedThisMonth": false, "dependents": 0, "since": "02/2024"},
    {"id": "c25", "name": "Wagner Siqueira", "email": "wagner.siqueira@empresademo.com.br", "cpf": "733.508.160-71", "contract": "CT-1021", "status": "ativo", "addedThisMonth": false, "dependents": 1, "since": "03/2024"},
    {"id": "c26", "name": "Lúcia Fontes", "email": "lucia.fontes@empresademo.com.br", "cpf": "402.817.630-19", "contract": "CT-2041", "status": "excluido", "addedThisMonth": false, "dependents": 0, "since": "07/2024", "removed": "10/11/2026"},
    {"id": "c27", "name": "Roberto Dias", "email": "roberto.dias@empresademo.com.br", "cpf": "586.024.190-77", "contract": "CT-1021", "status": "excluido", "addedThisMonth": false, "dependents": 1, "since": "01/2025", "removed": "10/11/2026"},
    {"id": "c28", "name": "Sandra Melo", "email": "sandra.melo@empresademo.com.br", "cpf": "659.731.240-05", "contract": "CT-1021", "status": "excluido", "addedThisMonth": false, "dependents": 0, "since": "09/2025", "removed": "10/11/2026"},
  ],
  // Preferência de comunicação: assunto × canal. "locked" = obrigatório por segurança.
  contactPreferences: {
    channels: [{ id: "email", label: "E-mail" }, { id: "sms", label: "SMS" }, { id: "whatsapp", label: "WhatsApp" }, { id: "app", label: "App" }],
    topics: [
      { id: "boletos", label: "Boletos e cobranças", hint: "Vencimentos, 2ª via e confirmação de pagamento", on: ["email", "whatsapp", "app"] },
      { id: "plano", label: "Avisos do plano", hint: "Mudanças de cobertura, carteirinha e contrato", on: ["email", "app"] },
      { id: "bommed", label: "BomMed e guias", hint: "Guias autorizadas e lembretes de consulta", on: ["whatsapp", "app"] },
      { id: "seguranca", label: "Segurança e códigos de acesso", hint: "Sempre ativo para proteger sua conta", on: ["email", "sms"], locked: true },
      { id: "ofertas", label: "Novidades e ofertas", hint: "Benefícios e campanhas do Grupo Bom Pastor", on: [] },
    ],
  },
  billing: mockBilling,
  communications: mockCommunications,
  // Meus Chamados (protocolos). status: registrado | andamento | pendencia | concluido
  tickets: [
    { id: "BP-2611-0455", owner: "empresa", category: "Cadastro", title: "Incluir colaboradora: Renata Lima", opened: "18/11/2026, 10:20", status: "concluido", request: "Inclusão no contrato CT-1021.", update: "Renata incluída no contrato Bom Corp Essencial.", updated: "19/11/2026", history: [{ when: "18/11/2026, 10:20", who: "Você, pelo painel", text: "Pedido registrado." }, { when: "19/11/2026, 09:02", who: "Camila · Gerente de conta", text: "Inclusão feita no contrato CT-1021." }] },
    { id: "BP-2611-0461", owner: "empresa", category: "Plano e contrato", title: "Trocar plano: Ana Souza", opened: "25/11/2026, 16:05", status: "andamento", request: "Passar Ana Souza para o Bom Corp Saúde.", update: "Troca agendada para a próxima fatura.", updated: "26/11/2026", history: [{ when: "25/11/2026, 16:05", who: "Você, pelo painel", text: "Pedido registrado." }, { when: "26/11/2026, 11:40", who: "Camila · Gerente de conta", text: "Troca agendada para a próxima fatura." }] },
    { id: "BP-2611-0412", category: "Plano e contrato", title: "2ª via do contrato assinado", opened: "28/11/2026, 11:12", status: "andamento", request: "Quero uma cópia do contrato para conferir os dependentes incluídos.", update: "Equipe de contratos separando a cópia assinada. Envio por e-mail em até 2 dias úteis.", updated: "29/11/2026", history: [{ when: "28/11/2026, 11:12", who: "Você, pelo app", text: "Pedido registrado." }, { when: "28/11/2026, 15:40", who: "Carla · Contratos", text: "Recebemos o pedido e separamos a pasta do seu contrato." }, { when: "29/11/2026, 10:05", who: "Carla · Contratos", text: "Cópia assinada localizada. Envio por e-mail em até 2 dias úteis." }] },
    { id: "BP-2611-0388", category: "Dependentes", title: "Incluir dependente: Marcos", opened: "11/11/2026, 14:45", status: "pendencia", request: "Incluir meu sogro, Marcos, como dependente do plano.", update: "Falta a foto do documento com CPF do Marcos. Responda este chamado com o arquivo para seguirmos.", updated: "26/11/2026", need: "Enviar documento com CPF", history: [{ when: "11/11/2026, 14:45", who: "Você, por telefone", text: "Pedido registrado pela central 0800." }, { when: "12/11/2026, 09:20", who: "Rafael · Cadastro", text: "Documentos recebidos pelo WhatsApp. Conferindo com a unidade." }, { when: "26/11/2026, 16:02", who: "Rafael · Cadastro", text: "Falta a foto do documento com CPF do Marcos." }] },
    { id: "BP-2607-0130", category: "Cadastro", title: "Atualização do endereço de cobrança", opened: "03/07/2026, 09:30", status: "concluido", request: "Mudei de endereço e preciso atualizar a cobrança.", update: "Endereço atualizado e confirmado por telefone.", updated: "04/07/2026", history: [{ when: "03/07/2026, 09:30", who: "Você, no balcão", text: "Pedido registrado na unidade Barueri." }, { when: "04/07/2026, 11:18", who: "Júlia · Cadastro", text: "Endereço atualizado e confirmado com você por telefone." }] },
  ],
  // Parcelas em aberto para a central de pendências (plano inadimplente).
  overdueInstallments: [
    { month: "Agosto/2026", due: "10/08/2026", amount: 250, state: "expirada", daysLate: 112 },
    { month: "Setembro/2026", due: "10/09/2026", amount: 250, state: "atrasada", daysLate: 81 },
    { month: "Outubro/2026", due: "10/10/2026", amount: 250, state: "atrasada", daysLate: 51 },
    { month: "Novembro/2026", due: "10/11/2026", amount: 250, state: "atrasada", daysLate: 20 },
  ],
  guides: mockGuides,
  // Consulta de atendimentos BomMed (demonstração). status: agendado | realizado | cancelado | expirado
  appointments: [
    { id: "AT-26-1104", guide: "BP-2026-1104", status: "agendado", dateISO: "2026-12-04", date: "04 DEZ", time: "14:30", category: "Consulta", specialty: "Dermatologia", professional: "Dra. Camila Rocha", place: "Clínica Vida Plena", address: "Av. Paulista, 1500 · São Paulo", beneficiary: "ana", full: 280, paid: 182, discount: "35%" },
    { id: "AT-26-1121", guide: "BP-2026-1121", status: "agendado", dateISO: "2026-12-11", date: "11 DEZ", time: "08:00", category: "Exames", specialty: "Hemograma completo", professional: "Lab Bom Pastor", place: "Lab Bom Pastor · Unidade Centro", address: "R. Augusta, 320 · São Paulo", beneficiary: "fernando", full: 60, paid: 45, discount: "25%", prep: "Jejum de 8 horas." },
    { id: "AT-26-0918", guide: "BP-2026-0918", status: "realizado", dateISO: "2026-09-18", date: "18 SET", time: "10:00", category: "Consulta", specialty: "Cardiologia", professional: "Dr. Paulo Andrade", place: "Instituto do Coração Limeira", address: "R. Barão de Cascalho, 210 · Limeira", beneficiary: "fernando", full: 320, paid: 208, discount: "35%" },
    { id: "AT-26-0903", guide: "BP-2026-0903", status: "realizado", dateISO: "2026-09-03", date: "03 SET", time: "16:15", category: "Consulta", specialty: "Clínico geral", professional: "Dra. Lúcia Mendes", place: "Clínica Bom Pastor", address: "Av. Campinas, 88 · Limeira", beneficiary: "fernando", full: 200, paid: 140, discount: "30%", rated: 5 },
    { id: "AT-26-0822", guide: "BP-2026-0822", status: "realizado", dateISO: "2026-08-22", date: "22 AGO", time: "07:30", category: "Exames", specialty: "Exame laboratorial", professional: "Lab Bom Pastor", place: "Lab Bom Pastor · Unidade Centro", address: "R. Augusta, 320 · São Paulo", beneficiary: "fernando", full: 140, paid: 105, discount: "25%", rated: 4 },
    { id: "AT-26-0714", guide: "BP-2026-0714", status: "realizado", dateISO: "2026-07-14", date: "14 JUL", time: "09:00", category: "Consulta", specialty: "Pediatria", professional: "Dr. Renato Lima", place: "Clínica Pequenos Passos", address: "R. Tiradentes, 45 · Limeira", beneficiary: "lucas", full: 240, paid: 156, discount: "35%" },
    { id: "AT-26-0630", guide: "BP-2026-0630", status: "realizado", dateISO: "2026-06-30", date: "30 JUN", time: "11:00", category: "Terapias", specialty: "Fisioterapia", professional: "Studio Movimento", place: "Studio Movimento", address: "R. Sete de Setembro, 900 · Limeira", beneficiary: "joao", full: 150, paid: 105, discount: "30%" },
    { id: "AT-26-0605", guide: "BP-2026-0605", status: "cancelado", dateISO: "2026-06-05", date: "05 JUN", time: "15:00", category: "Consulta", specialty: "Dermatologia", professional: "Dra. Camila Rocha", place: "Clínica Vida Plena", address: "Av. Paulista, 1500 · São Paulo", beneficiary: "ana", full: 280, paid: 0, discount: "35%", note: "Cancelado por você em 03/06. Sem cobrança." },
    { id: "AT-26-0410", guide: "BP-2026-0410", status: "expirado", dateISO: "2026-04-10", date: "10 ABR", time: "", category: "Exames", specialty: "Ultrassonografia", professional: "Imagem Diagnósticos", place: "Imagem Diagnósticos", address: "R. Boa Morte, 1200 · Limeira", beneficiary: "joao", full: 220, paid: 0, discount: "30%", note: "A guia venceu sem uso (validade de 30 dias). Emita uma nova quando precisar." },
  ],
  guideCatalog: mockGuideCatalog,
};
