// Cria o Google Form de briefing do site de advocacia.
// Como usar: script.google.com → Novo projeto → colar este código → Executar "criarFormulario".
// O link do formulário aparece no "Registro de execução".

function criarFormulario() {
  const form = FormApp.create("Site do escritório: informações para o site");
  form
    .setDescription(
      "Oi, Dani! Este formulário reúne o que eu preciso para deixar o site do escritório pronto.\n\n" +
        "Só algumas perguntas são obrigatórias (marcadas com *). O resto você preenche se quiser ou se já tiver em mãos. " +
        "Se preferir, pode responder com tópicos que eu escrevo os textos e te mando para aprovar.\n\n" +
        "Fotos e a logo em boa qualidade podem ser enviadas pelo WhatsApp depois.\n\n" +
        "Lucas Vieira Web"
    )
    .setCollectEmail(false)
    .setLimitOneResponsePerUser(false)
    .setAllowResponseEdits(true)
    .setProgressBar(true)
    .setConfirmationMessage("Obrigado! Recebi suas respostas e já começo a ajustar o site. Qualquer dúvida te chamo no WhatsApp.");

  const texto = (titulo, ajuda, obrigatorio = false) =>
    form.addTextItem().setTitle(titulo).setHelpText(ajuda || "").setRequired(obrigatorio);
  const paragrafo = (titulo, ajuda, obrigatorio = false) =>
    form.addParagraphTextItem().setTitle(titulo).setHelpText(ajuda || "").setRequired(obrigatorio);
  const secao = (titulo, ajuda) => form.addPageBreakItem().setTitle(titulo).setHelpText(ajuda || "");

  // ---------- 1. Escritório ----------
  form.addSectionHeaderItem().setTitle("1. O escritório");
  texto("Nome oficial do escritório", "Exatamente como deve aparecer no site (como está registrado na OAB). Ex.: Zillig Trinhain Advogados", true);
  texto("Registro da sociedade na OAB/SP", "Se o escritório for sociedade registrada. Se ainda não for, deixe em branco.");
  texto("Ano de fundação", "Só se quiser que apareça no site.");
  form
    .addMultipleChoiceItem()
    .setTitle("A logo que eu tenho (fundo azul-escuro com o TZ dourado) é a versão final?")
    .setChoiceValues(["Sim, é essa", "Tenho uma versão melhor / arquivo original (mando pelo WhatsApp)", "A logo ainda vai mudar"])
    .setRequired(false);

  // ---------- 2. Advogadas ----------
  secao("2. As advogadas", "Essas informações aparecem na seção \"Equipe\". O nome completo e a OAB são exigidos pelas regras de publicidade da OAB.");
  form.addSectionHeaderItem().setTitle("Advogada 1");
  texto("Advogada 1: nome como deve aparecer", "Ex.: Dra. Maria Silva", true);
  texto("Advogada 1: número da OAB", "Ex.: OAB/SP 123.456", true);
  texto("Advogada 1: cargo", "Ex.: Sócia-fundadora");
  paragrafo("Advogada 1: formação e especializações", "Faculdade, pós-graduação, cursos, áreas em que mais atua.");
  paragrafo("Advogada 1: breve apresentação", "Um parágrafo curto ou tópicos. Eu ajusto o texto.");

  form.addSectionHeaderItem().setTitle("Advogada 2").setHelpText("Se o site for só de uma advogada, deixe em branco.");
  texto("Advogada 2: nome como deve aparecer");
  texto("Advogada 2: número da OAB");
  texto("Advogada 2: cargo");
  paragrafo("Advogada 2: formação e especializações");
  paragrafo("Advogada 2: breve apresentação");

  form
    .addMultipleChoiceItem()
    .setTitle("Fotos profissionais")
    .setHelpText("Fotos com boa luz e fundo neutro deixam o site bem mais pessoal.")
    .setChoiceValues(["Já tenho, mando pelo WhatsApp", "Ainda vou tirar", "Prefiro o site sem fotos por enquanto"])
    .setRequired(false);

  // ---------- 3. Áreas de atuação ----------
  secao("3. Áreas de atuação");
  form
    .addCheckboxItem()
    .setTitle("Em quais áreas o escritório atua?")
    .setHelpText("Marque todas que se aplicam.")
    .setChoiceValues([
      "Família e Sucessões",
      "Civil (contratos, indenizações, cobranças)",
      "Trabalhista",
      "Previdenciário",
      "Consumidor",
      "Empresarial",
      "Imobiliário",
      "Tributário",
      "Criminal",
      "Bancário",
      "Saúde (planos de saúde, medicamentos)",
      "Digital / Proteção de dados (LGPD)",
    ])
    .showOtherOption(true)
    .setRequired(true);
  texto("Qual é o carro-chefe do escritório?", "A área que deve aparecer em mais destaque.");
  paragrafo(
    "Serviços específicos de cada área",
    "Opcional. Ex.: Família → divórcio, pensão, guarda, inventário. Se deixar em branco, eu uso exemplos comuns e você revisa."
  );
  form
    .addCheckboxItem()
    .setTitle("Quem vocês atendem?")
    .setChoiceValues(["Pessoas físicas", "Empresas"])
    .setRequired(false);

  // ---------- 4. Contato ----------
  secao("4. Atendimento e contato");
  texto("WhatsApp do escritório", "O número que vai nos botões do site. Ex.: (11) 91234-5678", true);
  texto("Telefone fixo", "Se tiver.");
  texto("E-mail de contato");
  texto("Instagram", "Ex.: @escritorio");
  texto("LinkedIn", "Link do perfil ou da página.");
  form
    .addMultipleChoiceItem()
    .setTitle("Como é o atendimento?")
    .setChoiceValues(["Presencial e online", "Só presencial", "Só online"])
    .setRequired(false);
  paragrafo("Endereço completo do escritório", "Rua, número, sala, bairro, cidade e CEP. Se o atendimento for só online, deixe em branco.");
  texto("Horário de atendimento", "Ex.: Segunda a sexta, das 9h às 18h");
  form
    .addMultipleChoiceItem()
    .setTitle("Atendem clientes de outras cidades ou estados?")
    .setChoiceValues(["Sim", "Não", "Depende do caso"])
    .setRequired(false);

  // ---------- 5. Textos e estilo ----------
  secao("5. Textos e estilo", "Tudo opcional. Eu posso escrever os textos e te mandar para aprovar.");
  form
    .addMultipleChoiceItem()
    .setTitle("Qual tom combina mais com o escritório?")
    .setChoiceValues(["Acolhedor e próximo", "Técnico e objetivo", "Corporativo e formal", "Um equilíbrio entre eles"])
    .setRequired(false);
  paragrafo("Como você descreveria o escritório em poucas frases?");
  texto("Uma frase que represente o escritório", "Pode virar o destaque do site.");
  paragrafo("Perguntas que os clientes sempre fazem", "Elas entram na seção \"Dúvidas frequentes\".");
  paragrafo("Sites que você gosta", "Links de sites (de advocacia ou não) para eu me inspirar.");

  // ---------- 6. Domínio ----------
  secao("6. Endereço do site (domínio)");
  form
    .addMultipleChoiceItem()
    .setTitle("Vocês já têm um domínio?")
    .setHelpText("Escritórios podem usar o final .adv.br (ex.: zilligtrinhain.adv.br), registrado no Registro.br com a OAB.")
    .setChoiceValues(["Sim, já temos", "Não, queremos registrar", "Não sei / quero ajuda"])
    .setRequired(false);
  texto("Qual domínio? (se já tiver ou se tiver preferência)");

  // ---------- 7. Final ----------
  secao("7. Para finalizar");
  form
    .addMultipleChoiceItem()
    .setTitle("Tem fotos do escritório (recepção, sala de reunião, vocês juntas)?")
    .setChoiceValues(["Sim, mando pelo WhatsApp", "Ainda não", "Prefiro sem fotos do espaço"])
    .setRequired(false);
  paragrafo("Mais alguma coisa que você quer no site?", "Ideias, algo que viu em outro site, algo que não quer de jeito nenhum…");

  // Planilha com as respostas (fica no seu Drive)
  const planilha = SpreadsheetApp.create("Respostas: informações para o site (advocacia)");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());

  Logger.log("Link para enviar: " + form.getPublishedUrl());
  Logger.log("Editar formulário: " + form.getEditUrl());
  Logger.log("Planilha de respostas: " + planilha.getUrl());
}
