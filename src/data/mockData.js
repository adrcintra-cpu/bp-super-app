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
  { id: "lucas", name: "Lucas da Silva", role: "Filho", number: "BP-248197-25", benefitCode: "BP 9284 7715", cpf: "153.509.460-56", birth: "05/03/2014", initials: "LS", detail: "Filho • 12 anos" },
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
  { category: "financeiro", unread: true, label: "FINANCEIRO", title: "Boleto disponível", message: "Sua mensalidade de outubro vence em 10/10.", time: "há 2h" },
  { category: "bommed", unread: true, label: "BOMMED", title: "Nova guia autorizada", message: "Guia médica autorizada para Dr. Paulo Andrade.", time: "ontem" },
  { category: "notice", unread: false, label: "CADASTRO", title: "Telefone confirmado", message: "Seu novo telefone foi verificado com sucesso.", time: "2 dias" },
  { category: "notice", unread: false, label: "COMUNICADO", title: "Novo benefício disponível", message: "Conheça as novas vantagens para titulares.", time: "5 dias" },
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
  // Central de Acionamento: catálogo completo (demonstração). action: call | video | route.
  serviceCategories: [
    { id: "funeral", name: "Funeral e luto", tone: "cremacao", icon: "heart-handshake" },
    { id: "saude", name: "Saúde", tone: "med", icon: "heart-pulse" },
    { id: "pet", name: "Pet", tone: "pet", icon: "dog" },
    { id: "veiculo", name: "Veículo", tone: "auto", icon: "car" },
    { id: "familia", name: "Família e casa", tone: "corp", icon: "home" },
    { id: "atendimento", name: "Atendimento", tone: "descanso", icon: "message-circle" },
  ],
  services: [
    { cat: "funeral", name: "Funeral familiar", text: "Falecimento de titular ou dependente. Organizamos tudo, do velório à cremação.", action: "call", label: "Ligar agora", h24: true, keys: "obito morte falecimento velorio enterro" },
    { cat: "funeral", name: "Translado do corpo", text: "Levamos o corpo até a cidade escolhida, até 300 km.", action: "call", label: "Ligar agora", h24: true, keys: "transporte viagem" },
    { cat: "funeral", name: "Cremação", text: "Cremação com urna de cinzas e coroa de flores.", action: "call", label: "Ligar agora", h24: true, keys: "crematorio cinzas" },
    { cat: "funeral", name: "Apoio no luto", text: "Conversa com psicólogos para toda a família.", action: "route", route: "instituto", label: "Pedir apoio", keys: "psicologo acolhimento tristeza" },
    { cat: "saude", name: "Telemedicina", text: "Médico por vídeo 24h para você e seus dependentes.", action: "video", label: "Iniciar consulta", h24: true, keys: "medico consulta video online" },
    { cat: "saude", name: "Consultas com desconto", text: "Até 35% de desconto na rede credenciada BomMed.", action: "route", route: "rede", label: "Buscar na rede", keys: "guia especialista clinica" },
    { cat: "saude", name: "Exames com desconto", text: "Laboratórios e imagem com desconto na rede.", action: "route", route: "rede", label: "Buscar na rede", keys: "laboratorio sangue raio x" },
    { cat: "saude", name: "Farmácias parceiras", text: "Desconto em remédios apresentando a carteirinha.", action: "route", route: "carteirinha", label: "Ver carteirinha", keys: "remedio medicamento drogaria" },
    { cat: "pet", name: "Funeral pet", text: "Despedida e cremação individual do seu pet.", action: "call", label: "Ligar agora", h24: true, keys: "cachorro gato animal morte" },
    { cat: "pet", name: "Telemedicina pet", text: "Veterinário por vídeo, a qualquer hora.", action: "video", label: "Iniciar consulta", h24: true, keys: "veterinario cachorro gato" },
    { cat: "pet", name: "Consulta veterinária", text: "Atendimento presencial na rede com preço especial.", action: "call", label: "Agendar", keys: "veterinario clinica" },
    { cat: "veiculo", name: "Reboque", text: "Guincho para o seu carro em caso de pane ou batida.", action: "call", label: "Pedir socorro", h24: true, keys: "guincho carro acidente" },
    { cat: "veiculo", name: "Pane seca ou elétrica", text: "Combustível ou bateria para seguir viagem.", action: "call", label: "Pedir socorro", h24: true, keys: "bateria gasolina combustivel" },
    { cat: "veiculo", name: "Troca de pneu", text: "Um técnico vai até você trocar o pneu.", action: "call", label: "Pedir socorro", h24: true, keys: "pneu furado estepe" },
    { cat: "veiculo", name: "Chaveiro", text: "Perdeu ou trancou a chave dentro do carro.", action: "call", label: "Pedir socorro", h24: true, keys: "chave trancada" },
    { cat: "familia", name: "Assistência residencial", text: "Encanador, eletricista e chaveiro em casa, em emergências.", action: "call", label: "Ligar agora", h24: true, keys: "casa encanador eletricista vazamento" },
    { cat: "familia", name: "Orientação jurídica", text: "Tire dúvidas sobre inventário e documentos após a perda.", action: "call", label: "Ligar", keys: "advogado inventario documentos heranca" },
    { cat: "atendimento", name: "Central de atendimento", text: "Dúvidas sobre plano, pagamentos e cadastro.", action: "call", label: "Ligar", keys: "duvida sac telefone" },
    { cat: "atendimento", name: "Abrir chamado", text: "Peça pelo app e acompanhe em Meus chamados.", action: "route", route: "chamados", label: "Abrir chamado", keys: "protocolo pedido solicitacao" },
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
    { id: "BP-2611-0412", category: "Plano e contrato", title: "2ª via do contrato assinado", opened: "28/11/2026, 11:12", status: "andamento", request: "Quero uma cópia do contrato para conferir os dependentes incluídos.", update: "Equipe de contratos separando a cópia assinada. Envio por e-mail em até 2 dias úteis.", updated: "29/11/2026" },
    { id: "BP-2611-0388", category: "Dependentes", title: "Incluir dependente: Marcos", opened: "11/11/2026, 14:45", status: "pendencia", request: "Incluir meu sogro, Marcos, como dependente do plano.", update: "Falta a foto do documento com CPF do Marcos. Responda este chamado com o arquivo para seguirmos.", updated: "26/11/2026", need: "Enviar documento com CPF" },
    { id: "BP-2607-0130", category: "Cadastro", title: "Atualização do endereço de cobrança", opened: "03/07/2026, 09:30", status: "concluido", request: "Mudei de endereço e preciso atualizar a cobrança.", update: "Endereço atualizado e confirmado por telefone.", updated: "04/07/2026" },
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
