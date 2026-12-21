(() => {
  // Original text, Galician, English, optional Spanish override, and Portuguese.
  const messages = new Map(`
Actividades|Actividades|Activities||Atividades
Actividades · Club Alagua|Actividades · Club Alagua|Activities · Club Alagua||Atividades · Club Alagua
Saltar al contenido|Saltar ao contido|Skip to content||Saltar para o conteúdo
Principal|Principal|Main navigation||Navegação principal
Menú|Menú|Menu||Menu
Idioma|Idioma|Language||Idioma
Noticias|Novas|News||Notícias
Noticias del club|Novas do club|Club news||Notícias do clube
← Noticias del club|← Novas do club|← Club news||← Notícias do clube
Noticias del club · Club Alagua|Novas do club · Club Alagua|Club news · Club Alagua||Notícias do clube · Club Alagua
Últimas noticias|Últimas novas|Latest news||Últimas notícias
Todas las noticias →|Todas as novas →|All news →||Todas as notícias →
Noticia ↗|Nova ↗|Read more ↗||Notícia ↗
Estación meteo|Estación meteo|Weather station||Estação meteorológica
Estación meteorológica|Estación meteorolóxica|Weather station||Estação meteorológica
Conectando con la estación|Conectando coa estación|Connecting to the station||A ligar à estação
estación desconectada|estación desconectada|station offline||estação desligada
El club|O club|The club||O clube
Recursos|Recursos|Resources||Recursos
Club náutico · A Guarda|Club náutico · A Guarda|Sailing club · A Guarda||Clube náutico · A Guarda
Vela deportiva|Vela deportiva|Sport sailing||Vela desportiva
Regatas|Regatas|Regattas||Regatas
Regatas de 2026|Regatas de 2026|2026 regattas||Regatas de 2026
Embarcaciones tradicionales|Embarcacións tradicionais|Traditional boats||Embarcações tradicionais
La gamela Insuiña|A gamela Insuiña|The gamela Insuiña||A gamela Insuiña
Actividades de 2026|Actividades de 2026|2026 activities||Atividades de 2026
Archivo de actividades · 2018–2025|Arquivo de actividades · 2018–2025|Activities archive · 2018–2025||Arquivo de atividades · 2018–2025
Otras actividades|Outras actividades|Other activities||Outras atividades
Temporada|Tempada|Season||Temporada
Clasificación ↗|Clasificación ↗|Results ↗||Classificação ↗
Clasificación de|Clasificación de|Results for||Classificação de
Noticia sobre|Nova sobre|Article about||Notícia sobre
Resultados|Resultados|Results||Resultados
Cancelado|Cancelado|Cancelled||Cancelado
Crónica|Crónica|Report||Crónica
Más información|Máis información|More information||Mais informações
Documento|Documento|Document||Documento
Inscripción y AR|Inscrición e AR|Registration and notice of race||Inscrição e AR
Viento del noroeste|Vento do noroeste|Northwest wind||Vento de noroeste
Viento medio|Vento medio|Average wind||Vento médio
Racha máxima|Refacho máximo|Peak gust||Rajada máxima
Temperatura|Temperatura|Temperature||Temperatura
Humedad relativa|Humidade relativa|Relative humidity||Humidade relativa
Presión atmosférica|Presión atmosférica|Atmospheric pressure||Pressão atmosférica
Lluvia del día|Chuvia do día|Rainfall today||Precipitação do dia
Predicciones:|Predicións:|Forecasts:||Previsões:
En directo:|En directo:|Live:||Em direto:
Actualizado:|Actualizado:|Updated:||Atualizado:
Webcam Monte Sta Trega (CRTVG) ↗|Webcam Monte Sta Trega (CRTVG) ↗|Monte Sta Trega webcam (CRTVG) ↗||Webcam Monte Sta Trega (CRTVG) ↗
Fotos y recursos|Fotos e recursos|Photos and resources||Fotos e recursos
Fotos|Fotos|Photos||Fotos
Reglamentos|Regulamentos|Rules||Regulamentos
Reglamento Regatas 2017-2020|Regulamento de Regatas 2017-2020|2017–2020 Racing Rules||Regras de Regata 2017-2020
Rutas y cartografía|Rutas e cartografía|Routes and charts||Rotas e cartografia
Derrotero TRIM|Derroteiro TRIM|TRIM sailing directions||Roteiro TRIM
Manuales|Manuais|Manuals||Manuais
Cuaderno Técnico 420|Caderno técnico 420|420 technical handbook||Caderno técnico 420
Cuaderno Técnico 470|Caderno técnico 470|470 technical handbook||Caderno técnico 470
Manual maniobra 470|Manual de manobras 470|470 manoeuvring manual||Manual de manobras 470
Guía navegación básica|Guía de navegación básica|Basic sailing guide||Guia de navegação básica
Guía puesta a punto 420|Guía de posta a punto 420|420 tuning guide||Guia de afinação 420
Guía de montado Vaurien|Guía de montaxe Vaurien|Vaurien rigging guide||Guia de montagem Vaurien
Entidades colaboradoras|Entidades colaboradoras|Partner organisations||Entidades parceiras
Entidad Local Menor de Camposancos|Entidade Local Menor de Camposancos|Camposancos local council||Entidade Local Menor de Camposancos
Flota de vela ligera navegando en el Miño|Frota de vela lixeira a navegar no Miño|Dinghy fleet sailing on the Miño||Frota de vela ligeira a navegar no Minho
Gamela con vela branca e a súa tripulación xunto ao dique|Gamela con vela branca e a súa tripulación xunto ao dique|Gamela with a white sail and crew beside the breakwater|Gamela con vela blanca y su tripulación junto al dique|Gamela com vela branca e a sua tripulação junto ao molhe
O club Alagua (Asociación de Lecer Acuática Guardesa) é unha asociación sen ánimo de lucro coa finalidade de practicar e fomentar os deportes acuáticos no Baixo Miño, principalmente a vela lixeira e a navegación en embarcacións tradicionais.|O club Alagua (Asociación de Lecer Acuática Guardesa) é unha asociación sen ánimo de lucro coa finalidade de practicar e fomentar os deportes acuáticos no Baixo Miño, principalmente a vela lixeira e a navegación en embarcacións tradicionais.|Club Alagua (Asociación de Lecer Acuática Guardesa) is a nonprofit association that practises and promotes water sports in the lower Miño, mainly dinghy sailing and sailing in traditional boats.|El Club Alagua (Asociación de Lecer Acuática Guardesa) es una asociación sin ánimo de lucro dedicada a practicar y fomentar los deportes acuáticos en el Baixo Miño, principalmente la vela ligera y la navegación en embarcaciones tradicionales.|O Club Alagua (Asociación de Lecer Acuática Guardesa) é uma associação sem fins lucrativos que pratica e promove os desportos náuticos no Baixo Minho, sobretudo a vela ligeira e a navegação em embarcações tradicionais.
O club conta cunha gamela guardesa, unha das embarcacións tradicionais máis antigas de Galicia e orixinaria da Guarda. É unha embarcación moi mariñeira, adaptada ás condicións de mar aberto da costa guardesa. Tamén procuramos colaborar en todo o que podemos con outras asociacións de embarcacións tradicionais, especialmente coa Asociación Piueiro.|O club conta cunha gamela guardesa, unha das embarcacións tradicionais máis antigas de Galicia e orixinaria da Guarda. É unha embarcación moi mariñeira, adaptada ás condicións de mar aberto da costa guardesa. Tamén procuramos colaborar en todo o que podemos con outras asociacións de embarcacións tradicionais, especialmente coa Asociación Piueiro.|The club has a gamela guardesa, one of Galicia’s oldest traditional boats, which originated in A Guarda. It is a seaworthy boat suited to the open waters off A Guarda. We also work with other traditional boating associations whenever we can, especially with the Asociación Piueiro.|El club cuenta con una gamela guardesa, una de las embarcaciones tradicionales más antiguas de Galicia y originaria de A Guarda. Es una embarcación muy marinera, adaptada a las condiciones de mar abierto de la costa guardesa. También procuramos colaborar en todo lo que podemos con otras asociaciones de embarcaciones tradicionales, especialmente con la Asociación Piueiro.|O clube conta com uma gamela guardesa, uma das embarcações tradicionais mais antigas da Galiza e originária de A Guarda. É uma embarcação muito marinheira, adaptada às condições de mar aberto da costa de A Guarda. Também procuramos colaborar sempre que podemos com outras associações de embarcações tradicionais, especialmente com a Asociación Piueiro.
A maioría das nosas actividades teñen lugar no TRIM (Tramo Internacional do Río Miño), no tramo comprendido entre Tui e a desembocadura do Miño na praia do Muíño, en Camposancos (A Guarda).|A maioría das nosas actividades teñen lugar no TRIM (Tramo Internacional do Río Miño), no tramo comprendido entre Tui e a desembocadura do Miño na praia do Muíño, en Camposancos (A Guarda).|Most of our activities take place on the international stretch of the Miño River (TRIM), between Tui and the river mouth at O Muíño beach in Camposancos (A Guarda).|La mayoría de nuestras actividades tienen lugar en el TRIM (Tramo Internacional del Río Miño), entre Tui y la desembocadura del Miño en la playa de O Muíño, en Camposancos (A Guarda).|A maioria das nossas atividades decorre no TRIM (Troço Internacional do Rio Minho), entre Tui e a foz do Minho, na praia de O Muíño, em Camposancos (A Guarda).
Na actualidade, o club organiza diversas actividades ao longo do ano, principalmente no período estival, como regatas, paseos e encontros, abertas a todas as persoas que queiran participar.|Na actualidade, o club organiza diversas actividades ao longo do ano, principalmente no período estival, como regatas, paseos e encontros, abertas a todas as persoas que queiran participar.|The club organises regattas, outings and gatherings throughout the year, mainly in summer. Anyone who wants to take part is welcome.|El club organiza a lo largo del año, sobre todo en verano, regatas, paseos y encuentros abiertos a todas las personas que quieran participar.|O clube organiza regatas, passeios e encontros ao longo do ano, sobretudo no verão. As atividades são abertas a todas as pessoas que queiram participar.
Ademais das actividades promovidas polo club, tamén asistimos a eventos organizados por outros clubs e asociacións de Galicia e do norte de Portugal.|Ademais das actividades promovidas polo club, tamén asistimos a eventos organizados por outros clubs e asociacións de Galicia e do norte de Portugal.|We also attend events organised by other clubs and associations in Galicia and northern Portugal.|También asistimos a eventos organizados por otros clubes y asociaciones de Galicia y del norte de Portugal.|Além das atividades que organizamos, também participamos em eventos de outros clubes e associações da Galiza e do norte de Portugal.
Desde o club queremos animar a todo o mundo a coñecer e a gozar das posibilidades que nos ofrece a contorna acuática da nosa zona.|Desde o club queremos animar a todo o mundo a coñecer e a gozar das posibilidades que nos ofrece a contorna acuática da nosa zona.|We encourage everyone to discover and enjoy what our local waters have to offer.|Desde el club animamos a todo el mundo a conocer y disfrutar de las posibilidades que ofrece nuestro entorno acuático.|Convidamos todas as pessoas a descobrir e a desfrutar do que as águas da nossa região têm para oferecer.
Pola nosa banda, poñeremos toda a ilusión e o empeño posibles para achegar o noso medio a quen o desexe dun xeito saudable e respectuoso.|Pola nosa banda, poñeremos toda a ilusión e o empeño posibles para achegar o noso medio a quen o desexe dun xeito saudable e respectuoso.|We are committed to helping anyone who is interested enjoy our waters in a healthy, respectful way.|Ponemos toda nuestra ilusión y empeño en acercar nuestro entorno a quien lo desee de una manera saludable y respetuosa.|Queremos aproximar deste meio quem o desejar, de forma saudável e respeitadora, com todo o nosso entusiasmo e empenho.
Asociación sen ánimo de lucro para fomentar a práctica da vela e a navegación en embarcacións tradicionais no Baixo Miño.|Asociación sen ánimo de lucro para fomentar a práctica da vela e a navegación en embarcacións tradicionais no Baixo Miño.|Non-profit association promoting sailing and traditional boating on the lower Miño.|Asociación sin ánimo de lucro para fomentar la práctica de la vela y la navegación en embarcaciones tradicionales en el Baixo Miño.|Associação sem fins lucrativos para promover a vela e a navegação em embarcações tradicionais no Baixo Minho.
Canal de navegación TRIM|Canle de navegación TRIM|TRIM navigation channel||Canal de navegação TRIM
Canal de navegación TRIM · Club Alagua|Canle de navegación TRIM · Club Alagua|TRIM navigation channel · Club Alagua||Canal de navegação TRIM · Club Alagua
Aviso importante:|Aviso importante:|Important notice:||Aviso importante:
El mapa aquí mostrado está elaborado por miembros del club con fines meramente informativos, no se trata de cartografía oficial y por tanto el Club Alagua no se hace responsable de los posibles daños a embarcaciones o personas que puedan derivarse de su uso. El cauce del río Miño varía de un año a otro, por lo que se recomienda extremar las precauciones.|O mapa foi elaborado por membros do club con fins meramente informativos. Non é cartografía oficial e o Club Alagua non se fai responsable dos posibles danos a embarcacións ou persoas derivados do seu uso. O leito do río Miño varía dun ano a outro, polo que se recomenda extremar as precaucións.|Club members prepared this map for information only. It is not an official chart, and Club Alagua accepts no liability for damage to boats or injury to people arising from its use. The bed of the Miño changes from year to year, so use extreme caution.||Este mapa foi elaborado por membros do clube para fins meramente informativos. Não é cartografia oficial e o Club Alagua não se responsabiliza por eventuais danos em embarcações ou lesões em pessoas decorrentes da sua utilização. O leito do rio Minho varia de ano para ano, pelo que se recomenda a máxima prudência.
Mapa del tramo internacional del Miño|Mapa do tramo internacional do Miño|Map of the international stretch of the Miño||Mapa do troço internacional do Minho
leyenda mapa|lenda do mapa|map legend||legenda do mapa
Abrir en Google Maps|Abrir en Google Maps|Open in Google Maps||Abrir no Google Maps
Datos de interés para la navegación|Datos de interese para a navegación|Navigation information||Informações úteis para a navegação
El calado en un mismo punto puede variar más de dos metros entre marea alta y marea baja.|A profundidade nun mesmo punto pode variar máis de dous metros entre a preamar e a baixamar.|The water depth at a given point can vary by more than two metres between high and low tide.||A profundidade no mesmo ponto pode variar mais de dois metros entre a preia-mar e a baixa-mar.
El horario de las mareas entre A Guarda y Camposancos se incrementa en media hora aproximadamente. Esta diferencia se va incrementando a medida que remontamos el cauce del río, llegando a superar las dos horas a la altura de Tui.|As mareas en Camposancos chegan aproximadamente media hora máis tarde ca na Guarda. A diferenza aumenta río arriba e supera as dúas horas á altura de Tui.|Tides in Camposancos occur roughly half an hour later than in A Guarda. This delay increases upstream and exceeds two hours at Tui.||As marés em Camposancos ocorrem cerca de meia hora mais tarde do que em A Guarda. Esta diferença aumenta rio acima e ultrapassa as duas horas à altura de Tui.
Durante la subida de la marea, se genera una corriente ascendente de unos 3 nudos. Durante la bajada de la marea, la corriente descendente es de unos 4 nudos. La velocidad de la corriente depende en gran parte de las características orográficas y el calado presentes en cada zona, por lo que la corriente en un punto determinado puede variar bastante de estas velocidades estimadas.|Coa marea crecente, a corrente río arriba é duns 3 nós. Coa marea devalo, a corrente río abaixo é duns 4 nós. A velocidade depende en boa medida do relevo e da profundidade da zona, polo que pode afastarse bastante destas estimacións nun punto concreto.|The flood tide creates an upstream current of around 3 knots. The ebb tide creates a downstream current of around 4 knots. Current speed depends largely on local terrain and water depth, so it can differ considerably from these estimates at a given point.||Na enchente, a corrente para montante é de cerca de 3 nós. Na vazante, a corrente para jusante é de cerca de 4 nós. A velocidade da corrente depende em grande parte do relevo e da profundidade locais, pelo que pode diferir bastante destas estimativas num determinado ponto.
Debido a la peligrosidad para la navegación de la Barra Norte, la entrada y salida del río deberá realizarse por la Barra Sur, siguiendo la enfilación indicada por las señales de la playa de O Muiño.|Debido ao perigo que presenta a Barra Norte para a navegación, débese entrar e saír do río pola Barra Sur, seguindo a enfilación que indican os sinais da praia do Muíño.|Because the North Bar poses a navigation hazard, enter and leave the river through the South Bar, following the leading marks on O Muíño beach.||Devido ao perigo que a Barra Norte representa para a navegação, a entrada e a saída do rio devem ser feitas pela Barra Sul, seguindo o enfiamento indicado pelos sinais da praia de O Muíño.
O|O|W||O
NO|NO|NW||NO
SO|SO|SW||SO
`.trim().split('\n').map(line => {
    const [original, gl, en, es, pt] = line.split('|');
    return [original, { es: es || original, gl, en, pt }];
  }));

  const supported = ['gl', 'es', 'en', 'pt'];
  const select = document.getElementById('site-language');
  const storageKey = 'alagua-language';

  function savedLanguage() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function translate(text, language) {
    const key = text.trim().replace(/\s+/g, ' ');
    let value = messages.get(key)?.[language];
    if (!value) {
      const prefix = ['Temporada', 'Clasificación de', 'Noticia sobre', 'Documento']
        .find(label => key.startsWith(label + ' '));
      if (prefix) value = messages.get(prefix)[language] + key.slice(prefix.length);
    }
    if (!value && language === 'en' && /^\d.*\b(jun|jul|ago|sep|oct|dic)\b$/.test(key)) {
      const months = { jun: 'Jun', jul: 'Jul', ago: 'Aug', sep: 'Sep', oct: 'Oct', dic: 'Dec' };
      value = key.replace(/\b(jun|jul|ago|sep|oct|dic)\b/g, month => months[month]).replace(' y ', ' and ');
    }
    if (!value && language === 'gl' && /^\d.*\b(sep|dic)$/.test(key)) value = key.replace(' y ', ' e ').replace(/sep$/, 'set').replace(/dic$/, 'dec');
    if (!value && language === 'pt' && /^\d.*\bsep$/.test(key)) value = key.replace(' y ', ' e ').replace(/sep$/, 'set');
    return value ? text.replace(text.trim(), value) : text;
  }

  const textNodes = [];
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.data.trim() && !node.parentElement.closest('script, style, select, [data-original-language]')) {
      textNodes.push([node, node.data]);
    }
  }

  const attributes = [];
  for (const element of document.querySelectorAll('[aria-label], [alt], iframe[title], [lang], meta[name="description"]')) {
    if (element === document.documentElement || element.closest('option, [data-original-language]')) continue;
    for (const name of ['aria-label', 'alt', 'title', 'lang', 'content']) {
      if (element.hasAttribute(name)) attributes.push([element, name, element.getAttribute(name)]);
    }
  }

  function applyLanguage(language) {
    document.documentElement.lang = language;
    select.value = language;
    for (const [node, original] of textNodes) node.data = translate(original, language);
    for (const [element, name, original] of attributes) {
      element.setAttribute(name, name === 'lang' && original === 'gl' ? language : translate(original, language));
    }
  }

  const browserLanguage = (navigator.languages || [navigator.language])
    .map(locale => locale.toLowerCase().split('-')[0])
    .find(locale => supported.includes(locale));
  const saved = savedLanguage();
  applyLanguage(supported.includes(saved) ? saved : browserLanguage || 'es');
  select.hidden = false;
  select.addEventListener('change', () => {
    applyLanguage(select.value);
    try {
      localStorage.setItem(storageKey, select.value);
    } catch {
      // The selection still applies to the current page.
    }
  });
})();
