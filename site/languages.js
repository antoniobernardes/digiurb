const digiText=(()=>{
const dictionary={
 "Mapas": [
  "Maps",
  "Mapas"
 ],
 "Produtos": [
  "Products",
  "Productos"
 ],
 "Metodologia": [
  "Methodology",
  "Metodología"
 ],
 "Quem somos": [
  "About us",
  "Quiénes somos"
 ],
 "Área privada": [
  "Private area",
  "Área privada"
 ],
 "Geografia": [
  "Geography",
  "Geografía"
 ],
 "Navegação": [
  "Navigation",
  "Navegación"
 ],
 "Observatório Digi.Urb, mapas": [
  "Digi.Urb Observatory, maps",
  "Observatorio Digi.Urb, mapas"
 ],
 "Carregando cotações…": [
  "Loading quotes…",
  "Cargando cotizaciones…"
 ],
 "Não foi possível conferir todas as coletas. Exibindo o último levantamento validado disponível.": [
  "Some surveys could not be verified. Showing the latest validated survey.",
  "No se pudieron verificar todas las consultas. Se muestra el último relevamiento validado."
 ],
 "Cartografias do comércio digital": [
  "Mapping digital commerce",
  "Cartografías del comercio digital"
 ],
 "Prazo do frete grátis": [
  "Free shipping delivery time",
  "Plazo de entrega con envío gratis"
 ],
 "Prazo do frete pago": [
  "Paid shipping delivery time",
  "Plazo de entrega con envío de pago"
 ],
 "Valor do frete pago": [
  "Shipping fee",
  "Costo del envío de pago"
 ],
 "Disponibilidade de frete grátis": [
  "Free shipping availability",
  "Disponibilidad de envío gratis"
 ],
 "Ganho de tempo": [
  "Time saved",
  "Tiempo ahorrado"
 ],
 "Custo por dia antecipado": [
  "Cost per day saved",
  "Costo por día ahorrado"
 ],
 "Prazo (dias corridos)": [
  "Delivery time (calendar days)",
  "Plazo (días naturales)"
 ],
 "Frete (R$)": [
  "Shipping (R$)",
  "Envío (R$)"
 ],
 "Produtos com frete grátis": [
  "Products with free shipping",
  "Productos con envío gratis"
 ],
 "Dias antecipados": [
  "Days saved",
  "Días ahorrados"
 ],
 "R$ por dia": [
  "R$ per day",
  "R$ por día"
 ],
 "Sem ganho": [
  "No time saved",
  "Sin ahorro"
 ],
 "Sem estimativa": [
  "No estimate",
  "Sin estimación"
 ],
 "Região Metropolitana de Sorocaba": [
  "Sorocaba Metropolitan Area",
  "Región Metropolitana de Sorocaba"
 ],
 "Mapa das cotações na Região Metropolitana de Sorocaba": [
  "Shipping quotes in the Sorocaba Metropolitan Area",
  "Cotizaciones de envío en la Región Metropolitana de Sorocaba"
 ],
 "R. M. de Sorocaba": [
  "Sorocaba metro area",
  "R. M. de Sorocaba"
 ],
 "Recorte territorial": [
  "Geographic area",
  "Área geográfica"
 ],
 "Região": [
  "Region",
  "Región"
 ],
 "Município": [
  "Municipality",
  "Municipio"
 ],
 "Municípios": [
  "Municipalities",
  "Municipios"
 ],
 "Todos os municípios": [
  "All municipalities",
  "Todos los municipios"
 ],
 "Buscar município": [
  "Find a municipality",
  "Buscar municipio"
 ],
 "Municípios a exibir": [
  "Municipalities to display",
  "Municipios para mostrar"
 ],
 "Nenhum município encontrado.": [
  "No municipalities found.",
  "No se encontraron municipios."
 ],
 "Toda a região": [
  "Entire region",
  "Toda la región"
 ],
 "Mostrar toda a região": [
  "Show entire region",
  "Mostrar toda la región"
 ],
 "Aplicar": [
  "Apply",
  "Aplicar"
 ],
 "Filtros do mapa": [
  "Map filters",
  "Filtros del mapa"
 ],
 "Indicadores": [
  "Indicators",
  "Indicadores"
 ],
 "Camadas complementares": [
  "Map overlays",
  "Capas adicionales"
 ],
 "Arruamento": [
  "Street network",
  "Red vial"
 ],
 "Rodovias": [
  "Highways",
  "Carreteras"
 ],
 "Carregando arruamento…": [
  "Loading streets…",
  "Cargando la red vial…"
 ],
 "Não foi possível carregar o arruamento. Tente novamente.": [
  "Street network unavailable. Try again.",
  "No se pudo cargar la red vial. Inténtalo de nuevo."
 ],
 "Logradouros consultados": [
  "Streets surveyed",
  "Calles consultadas"
 ],
 "Logradouros agrupados por nome e município": [
  "Streets grouped by name and municipality",
  "Calles agrupadas por nombre y municipio"
 ],
 "Infraestrutura logística": [
  "Logistics infrastructure",
  "Infraestructura logística"
 ],
 "CEPs da amostra ou de rua": [
  "Sample or street postal codes",
  "Códigos postales de muestra o calle"
 ],
 "Referências rurais": [
  "Rural reference points",
  "Referencias rurales"
 ],
 "Pontos aproximados em grade de 1 km.": [
  "Approximate locations on a 1 km grid.",
  "Puntos aproximados en cuadrícula de 1 km."
 ],
 "Aproximar": [
  "Zoom in",
  "Acercar"
 ],
 "Afastar": [
  "Zoom out",
  "Alejar"
 ],
 "Enquadrar região": [
  "Fit region to view",
  "Encuadrar región"
 ],
 "Tela cheia": [
  "Full screen",
  "Pantalla completa"
 ],
 "Sair da tela cheia": [
  "Exit full screen",
  "Salir de pantalla completa"
 ],
 "Baixar mapa": [
  "Download map",
  "Descargar mapa"
 ],
 "Legenda e fontes": [
  "Legend and sources",
  "Leyenda y fuentes"
 ],
 "Fechar painel": [
  "Close panel",
  "Cerrar panel"
 ],
 "Dados": [
  "Data",
  "Datos"
 ],
 "Cartografia": [
  "Cartography",
  "Cartografía"
 ],
 "Rotas": [
  "Routes",
  "Rutas"
 ],
 "Organização": [
  "Compiled by",
  "Organización"
 ],
 "Síntese, mapas e site": [
  "Synthesis, maps and website",
  "Síntesis, mapas y sitio web"
 ],
 "Síntese dos dados, geração dos mapas e estruturação do site": [
  "Data synthesis, mapping and website design",
  "Síntesis de datos, elaboración de mapas y diseño del sitio web"
 ],
 "Valhalla e OSRM com dados de": [
  "Valhalla and OSRM using data from",
  "Valhalla y OSRM con datos de"
 ],
 "© colaboradores do OpenStreetMap": [
  "© OpenStreetMap contributors",
  "© colaboradores de OpenStreetMap"
 ],
 ", amostra de rotas, 2026.": [
  ", sample routes, 2026.",
  ", muestra de rutas, 2026."
 ],
 "IBGE, malha municipal, 2025.": [
  "IBGE, municipal boundaries, 2025.",
  "IBGE, límites municipales, 2025."
 ],
 "Faces de logradouros do IBGE e rodovias do DER-SP. IBGE, malha municipal, 2025.": [
  "IBGE street segments and DER-SP highways. IBGE, municipal boundaries, 2025.",
  "Tramos de calles del IBGE y carreteras del DER-SP. IBGE, límites municipales, 2025."
 ],
 "Prazo grátis": [
  "Free delivery time",
  "Plazo sin cargo"
 ],
 "Prazo pago": [
  "Paid delivery time",
  "Plazo con cargo"
 ],
 "Frete pago": [
  "Paid shipping",
  "Envío de pago"
 ],
 "Com frete grátis": [
  "With free shipping",
  "Con envío gratis"
 ],
 "Custo por dia": [
  "Cost per day",
  "Costo por día"
 ],
 "Comparação dos produtos": [
  "Product comparison",
  "Comparación de productos"
 ],
 "Prazo mediano por produto": [
  "Median delivery time by product",
  "Mediana del plazo por producto"
 ],
 "Modalidade": [
  "Shipping option",
  "Modalidad"
 ],
 "Entrega mais rápida": [
  "Fastest delivery",
  "Entrega más rápida"
 ],
 "Frete grátis": [
  "Free shipping",
  "Envío gratis"
 ],
 "Cada anúncio foi consultado nos mesmos 197 CEPs. A mediana considera apenas os CEPs com oferta na modalidade escolhida.": [
  "Each listing was checked for the same 197 postal codes. The median includes only postal codes where the selected option was available.",
  "Cada anuncio se consultó en los mismos 197 códigos postales. La mediana solo incluye los códigos con oferta en la modalidad elegida."
 ],
 "Preço, prazo e antecipação": [
  "Price, delivery time and time saved",
  "Precio, plazo y tiempo ahorrado"
 ],
 "Consulte as ofertas individuais na": [
  "View individual offers in the",
  "Consulta las ofertas individuales en el"
 ],
 ". As colunas de CEPs contam destinos distintos. Um mesmo destino pode ter as duas modalidades.": [
  ". Postal code columns count distinct destinations. Both options may be available at the same destination.",
  ". Las columnas de códigos postales cuentan destinos distintos. Un destino puede tener ambas modalidades."
 ],
 "Produto": [
  "Product",
  "Producto"
 ],
 "Grupo": [
  "Group",
  "Grupo"
 ],
 "Preço de referência": [
  "Reference price",
  "Precio de referencia"
 ],
 "Preço no piloto": [
  "Pilot price",
  "Precio del piloto"
 ],
 "Menor prazo¹": [
  "Shortest time¹",
  "Menor plazo¹"
 ],
 "CEPs grátis": [
  "Free shipping CEPs",
  "CEP sin cargo"
 ],
 "Prazo grátis¹": [
  "Free delivery time¹",
  "Plazo sin cargo¹"
 ],
 "CEPs pagos": [
  "Paid shipping CEPs",
  "CEP con cargo"
 ],
 "Prazo pago¹": [
  "Paid delivery time¹",
  "Plazo con cargo¹"
 ],
 "Frete pago¹": [
  "Shipping fee¹",
  "Costo de envío¹"
 ],
 "CEPs com ganho": [
  "CEPs saving time",
  "CEP con ahorro"
 ],
 "Custo/dia¹": [
  "Cost/day¹",
  "Costo/día¹"
 ],
 "¹ Medianas. O custo por dia considera somente as entregas antecipadas mediante pagamento. O traço indica ausência de observação aplicável.": [
  "¹ Medians. Cost per day includes only deliveries that arrive earlier with paid shipping. A dash indicates no applicable observation.",
  "¹ Medianas. El costo por día solo incluye entregas adelantadas mediante pago. El guion indica que no hay observaciones aplicables."
 ],
 "Buscas no Google Brasil": [
  "Google searches in Brazil",
  "Búsquedas en Google Brasil"
 ],
 "Google (tentativa)": [
  "Google (attempted)",
  "Google (intento)"
 ],
 "Porte": [
  "Size",
  "Tamaño"
 ],
 "Pequeno": [
  "Small",
  "Pequeño"
 ],
 "Médio": [
  "Medium",
  "Mediano"
 ],
 "Grande": [
  "Large",
  "Grande"
 ],
 "Até R$ 250": [
  "Up to R$ 250",
  "Hasta R$ 250"
 ],
 "Acima de R$ 250 até R$ 2.500": [
  "Over R$ 250 to R$ 2,500",
  "Más de R$ 250 hasta R$ 2.500"
 ],
 "Acima de R$ 2.500": [
  "Over R$ 2,500",
  "Más de R$ 2.500"
 ],
 "Sem candidato verificado": [
  "No verified candidate",
  "Sin candidato verificado"
 ],
 "Fone Anker P20i": [
  "Anker P20i earbuds",
  "Auriculares Anker P20i"
 ],
 "Geladeira Brastemp 385 L": [
  "Brastemp 385 L refrigerator",
  "Refrigerador Brastemp 385 L"
 ],
 "Cabo USB-C para Lightning": [
  "USB-C to Lightning cable",
  "Cable USB-C a Lightning"
 ],
 "Metodologia da coleta": [
  "Data collection methodology",
  "Metodología de recolección"
 ],
 "O que foi medido": [
  "What we measured",
  "Qué se midió"
 ],
 "Revisão mensal dos produtos": [
  "Monthly product review",
  "Revisión mensual de productos"
 ],
 "Endereços e CEPs": [
  "Addresses and postal codes (CEPs)",
  "Direcciones y códigos postales (CEP)"
 ],
 "Prazo e preço": [
  "Delivery time and price",
  "Plazo y precio"
 ],
 "Como foram desenhadas as manchas": [
  "How we mapped the surfaces",
  "Cómo se trazaron las superficies"
 ],
 "Limites de comparação": [
  "Limits of comparison",
  "Límites de la comparación"
 ],
 "Dados e exportações na Área privada": [
  "Data and exports in the private area",
  "Datos y exportaciones en el área privada"
 ],
 "Referências": [
  "References",
  "Referencias"
 ],
 "Consultar fonte": [
  "View source",
  "Consultar fuente"
 ],
 "Equipe": [
  "Team",
  "Equipo"
 ],
 "Grupos de pesquisa": [
  "Research groups",
  "Grupos de investigación"
 ],
 "Coordenador": [
  "Coordinator",
  "Coordinador"
 ],
 "Pesquisadores internos associados": [
  "Affiliated researchers at UFSCar",
  "Investigadores internos asociados"
 ],
 "Pesquisadores externos associados": [
  "External affiliated researchers",
  "Investigadores externos asociados"
 ],
 "Apoio técnico": [
  "Technical support",
  "Apoyo técnico"
 ],
 "Currículo Lattes": [
  "Lattes CV",
  "Currículum Lattes"
 ],
 "Equipe da UFSCar": [
  "UFSCar staff",
  "Equipo de la UFSCar"
 ],
 "Perfis elaborados com base em currículos Lattes, súmulas curriculares e informações institucionais da UFSCar.": [
  "Profiles based on Lattes CVs, résumé summaries and institutional information from UFSCar.",
  "Perfiles basados en currículos Lattes, resúmenes curriculares e información institucional de la UFSCar."
 ],
 "Rede de Pesquisadores sobre Cidades Médias": [
  "Research Network on Medium-Sized Cities",
  "Red de Investigadores sobre Ciudades Medias"
 ],
 "Conheça a ReCiMe ↗": [
  "Explore ReCiMe ↗",
  "Conoce la ReCiMe ↗"
 ],
 "Foram consultados seis anúncios do Mercado Livre em 197 CEPs da Região Metropolitana de Sorocaba. As 1.182 cotações registram promessas de entrega domiciliar naquele momento. A origem dos pacotes, o percurso do transportador e a entrega efetiva permanecem desconhecidos. A consulta semanal usa os mesmos anúncios e destinos. A Administração permite uma rodada adicional.": [
  "We checked six Mercado Livre listings for 197 postal codes (CEPs) in the Sorocaba Metropolitan Area. The 1,182 quotes record home delivery promises at the time of the survey. Package origins, carrier routes and actual delivery dates are unknown. Weekly checks use the same listings and destinations. Administrators can run an additional survey.",
  "Consultamos seis anuncios de Mercado Livre en 197 códigos postales (CEP) de la Región Metropolitana de Sorocaba. Las 1.182 cotizaciones registran las promesas de entrega a domicilio de ese momento. Se desconocen el origen de los paquetes, el recorrido del transportista y la entrega efectiva. La consulta semanal utiliza los mismos anuncios y destinos. Administración permite una ronda adicional."
 ],
 "A pesquisa mensal no Google Brasil considera os 30 dias anteriores. As posições do Google indicam interesse de busca. A matriz cruza três portes estimados e três faixas de valor. Os grupos do piloto registram a seleção original e podem divergir dessas faixas. A cesta permanece fixa até a validação de uma nova seleção. As comparações usam o mesmo anúncio e CEP, distinguindo o prazo restante da data prevista.": [
  "The monthly Google Brazil survey covers the previous 30 days. Google rankings reflect search interest. The matrix combines three estimated sizes with three price ranges. Pilot groups reflect the original selection and may differ from those ranges. The basket stays fixed until a new selection is validated. We compare the same listing and postal code, distinguishing the time remaining from the expected delivery date.",
  "La consulta mensual en Google Brasil abarca los 30 días anteriores. Las posiciones reflejan el interés de búsqueda. La matriz cruza tres tamaños estimados y tres rangos de precios. Los grupos del piloto reflejan la selección original y pueden diferir de esos rangos. La cesta se mantiene hasta validar una nueva selección. Comparamos el mismo anuncio y código postal, distinguiendo el plazo restante de la fecha prevista."
 ],
 "Dos 524 endereços selecionados, 500 tiveram CEP vinculado nos 27 municípios, com faixas de 5 km a partir do centro de Sorocaba e referência à rede viária (Valhalla e OSRM). A meta de 20 endereços por faixa não garante 20 CEPs distintos. Foram usadas referências do CNEFE do IBGE, Ipea e ViaCEP. Há 186 pontos com CEP rural de referência do distrito e 24 endereços sem CEP atribuído, excluídos das cotações. Endereços com o mesmo CEP compartilham a cotação. Nas estatísticas, cada CEP conta uma vez por anúncio.": [
  "Of 524 addresses selected across 27 municipalities, 500 were matched to postal codes. We used 5 km bands from central Sorocaba and the road network (Valhalla and OSRM). Targeting 20 addresses per band does not guarantee 20 distinct codes. Sources included IBGE’s CNEFE, Ipea and ViaCEP. For 186 points we used the district’s rural reference code. We excluded 24 addresses without codes from the quotes. Addresses with the same code share a quote. Each code counts once per listing in the statistics.",
  "De 524 direcciones seleccionadas en 27 municipios, 500 se vincularon a códigos postales. Usamos franjas de 5 km desde el centro de Sorocaba y la red vial como referencia (Valhalla y OSRM). La meta de 20 direcciones por franja no garantiza 20 códigos distintos. Utilizamos el CNEFE del IBGE, Ipea y ViaCEP. Hay 186 puntos con el código rural de referencia del distrito. Se excluyeron de las cotizaciones 24 direcciones sin código. Las direcciones con el mismo código comparten cotización. En las estadísticas, cada código cuenta una vez por anuncio."
 ],
 "O prazo em dias corridos é a diferença entre a data prometida pela API e a data da consulta. Em cada modalidade escolhemos a primeira data disponível e, em caso de empate, o menor preço em reais. O indicador de entrega mais rápida considera ambas as modalidades. O ganho é a diferença positiva entre o prazo grátis e o pago, ou zero se pagar não adianta a entrega. Sem as duas ofertas não há comparação. Dividimos o valor do frete pago pelos dias ganhos somente quando há antecipação.": [
  "Delivery time is the number of calendar days between the query and the date promised by the API. For each option we select the earliest date, breaking ties with the lowest price in Brazilian reais. Fastest delivery considers both options. Time saved is the free delivery time minus the paid delivery time, or zero if paying does not speed up delivery. Comparison requires both offers. We divide the shipping fee by days saved only when payment brings delivery forward.",
  "El plazo en días naturales es la diferencia entre la fecha prometida por la API y la fecha de consulta. Para cada modalidad elegimos la primera fecha disponible y, en caso de empate, el menor precio en reales. La entrega más rápida considera ambas modalidades. El ahorro es la diferencia positiva entre el plazo gratuito y el de pago, o cero si pagar no adelanta la entrega. Sin ambas ofertas no hay comparación. Dividimos el costo del envío por los días ahorrados solo si se adelanta la entrega."
 ],
 "O mapa reúne os seis anúncios. Antes da interpolação, calculamos a mediana de cada indicador por CEP, com o mesmo peso para cada anúncio com oferta aplicável. Quando há dois valores centrais, usamos a média dos dois. Ofertas ausentes ficam fora da mediana. A disponibilidade conta quantos dos seis anúncios oferecem frete grátis.": [
  "The map combines all six listings. Before interpolation, we calculate the median of each indicator by postal code, weighting all eligible listings equally. We average the two middle values when there are two. Missing offers are excluded. Availability counts how many of the six listings offer free shipping.",
  "El mapa reúne los seis anuncios. Antes de interpolar, calculamos la mediana de cada indicador por código postal, con igual peso para cada anuncio con oferta aplicable. Si hay dos valores centrales, usamos su promedio. Las ofertas ausentes se excluyen. La disponibilidad indica cuántos de los seis anuncios ofrecen envío gratis."
 ],
 "methodCounts": [
  "We calculate time saved and cost per day for each listing before taking medians. In $1 postal codes only one listing offered both options. Cost per day could be calculated for $2 postal codes. Click a point to see how many listings contributed.",
  "Calculamos el ahorro de tiempo y el costo por día por anuncio antes de obtener las medianas. En $1 códigos postales solo un anuncio ofreció ambas modalidades. Se pudo calcular el costo por día en $2 códigos postales. Haz clic en los puntos para ver cuántos anuncios contribuyeron."
 ],
 "Grade de 200 m em SIRGAS 2000 / UTM 23S (EPSG 31983), recortada pelos limites municipais. A distância de custo mínimo usa o algoritmo de Dijkstra com oito vizinhos. O custo por metro é 1 nas células de referência de vias do IBGE junto aos domicílios, 2 nas demais células domiciliares e 5 no restante. É uma aproximação da acessibilidade viária.": [
  "We use a 200 m grid in SIRGAS 2000 / UTM 23S (EPSG 31983), clipped to municipal boundaries. Least-cost distance uses Dijkstra’s algorithm with eight neighbors. Cost per meter is 1 in IBGE road reference cells adjacent to homes, 2 in other residential cells and 5 elsewhere. This approximates road accessibility.",
  "Usamos una cuadrícula de 200 m en SIRGAS 2000 / UTM 23S (EPSG 31983), recortada por los límites municipales. La distancia de costo mínimo usa el algoritmo de Dijkstra con ocho vecinos. El costo por metro es 1 en celdas de referencia vial del IBGE junto a viviendas, 2 en las demás celdas residenciales y 5 en el resto. Es una aproximación a la accesibilidad vial."
 ],
 "Na interpolação pelo inverso da distância (IDW), cada CEP contribui uma única vez por célula. Para distância de custo d em metros, o peso é (1 − (d/16000)²)² / (d² + 200²), limitado a d inferior a 16.000 e a 1.400 m da rede de apoio. A disponibilidade segue o CEP com maior peso. Se esse CEP não possui o indicador, a célula fica sem estimativa. Tons claros indicam suporte de um único CEP.": [
  "In inverse distance weighting (IDW), each postal code contributes once per cell. For cost distance d in meters, the weight is (1 − (d/16000)²)² / (d² + 200²), restricted to d below 16,000 and within 1,400 m of the support network. Availability follows the postal code with the greatest weight. If that code lacks the indicator, the cell has no estimate. Light shades indicate support from a single postal code.",
  "En la interpolación por distancia inversa (IDW), cada código postal contribuye una vez por celda. Para una distancia de costo d en metros, el peso es (1 − (d/16000)²)² / (d² + 200²), limitado a d inferior a 16.000 y a 1.400 m de la red de apoyo. La disponibilidad sigue el código postal de mayor peso. Si ese código carece del indicador, la celda queda sin estimación. Los tonos claros indican el aporte de un único código postal."
 ],
 "Os seis anúncios representam faixas de porte e preço. Diferenças entre vendedores e condições comerciais também podem influenciar os resultados.": [
  "The six listings represent size and price ranges. Differences between sellers and commercial terms may also influence results.",
  "Los seis anuncios representan rangos de tamaño y precio. Las diferencias entre vendedores y condiciones comerciales también pueden influir en los resultados."
 ],
 "Docente da graduação e da pós-graduação em Geografia da UFSCar, com doutorado e pós-doutorado em Geografia pela Unesp de Presidente Prudente. Pesquisa relações virtuais, plataformas digitais e culturas periféricas, com atuação em epistemologia e métodos qualitativos.": [
  "Teaches undergraduate and graduate geography at UFSCar. He earned a PhD and completed postdoctoral research in geography at Unesp in Presidente Prudente. He studies virtual relationships, digital platforms and peripheral cultures, with interests in epistemology and qualitative methods.",
  "Docente de grado y posgrado en Geografía en la UFSCar, con doctorado y posdoctorado en Geografía por la Unesp de Presidente Prudente. Investiga relaciones virtuales, plataformas digitales y culturas periféricas, así como epistemología y métodos cualitativos."
 ],
 "Professor titular da UFSCar em Sorocaba e pesquisador da Rede de Pesquisadores sobre Cidades Médias (ReCiMe). Doutor em Geografia pela Unesp de Rio Claro, estuda comércio, consumo, turismo e planejamento urbano.": [
  "Full professor at UFSCar in Sorocaba and ReCiMe researcher. He holds a PhD in geography from Unesp in Rio Claro and studies commerce, consumption, tourism and urban planning.",
  "Profesor titular de la UFSCar en Sorocaba e investigador de la ReCiMe. Doctor en Geografía por la Unesp de Rio Claro, estudia comercio, consumo, turismo y planificación urbana."
 ],
 "Professor titular da UFSCar, com doutorado e pós-doutorado em Geografia pela Unesp. Pesquisa cartografia escolar, formação de professores e conflitos socioambientais ligados aos resíduos sólidos e ao uso da terra.": [
  "Full professor at UFSCar with a PhD and postdoctoral research in geography at Unesp. He studies school cartography, teacher education and socio-environmental conflicts over solid waste and land use.",
  "Profesor titular de la UFSCar, con doctorado y posdoctorado en Geografía por la Unesp. Investiga cartografía escolar, formación docente y conflictos socioambientales vinculados a residuos sólidos y uso del suelo."
 ],
 "Docente da UFSCar, graduada e mestre em História e doutora pela USP. Investiga as relações entre história, arquitetura e urbanismo, além de formação profissional, gênero e relações étnico-raciais.": [
  "UFSCar faculty member with undergraduate and master’s degrees in history and a doctorate from USP. She studies the links between history, architecture and urban planning, as well as professional training, gender and ethnic and racial relations.",
  "Docente de la UFSCar, licenciada y magíster en Historia y doctora por la USP. Investiga las relaciones entre historia, arquitectura y urbanismo, además de formación profesional, género y relaciones étnico-raciales."
 ],
 "Foi professora titular da Unesp em Presidente Prudente. Estuda a produção do espaço urbano, as cidades médias e as relações entre centralidade, segregação e fragmentação socioespacial.": [
  "Former full professor at Unesp in Presidente Prudente. She studies the production of urban space, medium-sized cities and the links between centrality, segregation and socio-spatial fragmentation.",
  "Fue profesora titular de la Unesp en Presidente Prudente. Estudia la producción del espacio urbano, las ciudades medias y las relaciones entre centralidad, segregación y fragmentación socioespacial."
 ],
 "Professor titular de Geografia da UFRJ e doutor em Geografia pela Unesp. Pesquisa a produção do espaço urbano, a atuação dos agentes econômicos e as transformações das relações entre cidades e regiões.": [
  "Full professor of geography at UFRJ with a PhD in geography from Unesp. He studies the production of urban space, economic actors and changing relations between cities and regions.",
  "Profesor titular de Geografía de la UFRJ y doctor en Geografía por la Unesp. Investiga la producción del espacio urbano, los agentes económicos y las transformaciones de las relaciones entre ciudades y regiones."
 ],
 "Professora da Universidade Federal Fluminense em Angra dos Reis e doutora em Geografia pela UFRJ. Estuda segregação e fragmentação socioespacial, centralidade e insegurança urbana. Coordena o Grupo de Estudos sobre Reestruturação Urbana e Segregação Socioespacial da UFF.": [
  "Professor at Universidade Federal Fluminense in Angra dos Reis with a PhD in geography from UFRJ. She studies socio-spatial segregation and fragmentation, centrality and urban insecurity. She coordinates UFF’s research group on urban restructuring and socio-spatial segregation.",
  "Profesora de la Universidade Federal Fluminense en Angra dos Reis y doctora en Geografía por la UFRJ. Estudia segregación y fragmentación socioespacial, centralidad e inseguridad urbana. Coordina el grupo de estudios sobre reestructuración urbana y segregación socioespacial de la UFF."
 ],
 "Doutora em Geografia pela Unesp de Presidente Prudente, com pesquisa de pós-doutorado na UFRJ. Integra a ReCiMe e estuda as práticas espaciais de consumo, os centros e subcentros urbanos e a reestruturação das cidades médias.": [
  "Holds a PhD in geography from Unesp in Presidente Prudente and conducted postdoctoral research at UFRJ. A ReCiMe member, she studies spatial practices of consumption, urban centers and subcenters, and restructuring in medium-sized cities.",
  "Doctora en Geografía por la Unesp de Presidente Prudente, con investigación posdoctoral en la UFRJ. Integra la ReCiMe y estudia prácticas espaciales de consumo, centros y subcentros urbanos y reestructuración de ciudades medias."
 ],
 "Doutor em Geografia pela Universidade Estadual de Maringá, atua na pós-graduação em Geografia da Unimontes. Estuda a produção do espaço urbano e as transformações das cidades do norte de Minas Gerais.": [
  "Holds a PhD in geography from Universidade Estadual de Maringá and teaches in the graduate geography program at Unimontes. He studies the production of urban space and changes in cities in northern Minas Gerais.",
  "Doctor en Geografía por la Universidade Estadual de Maringá, trabaja en el posgrado en Geografía de la Unimontes. Estudia la producción del espacio urbano y los cambios en las ciudades del norte de Minas Gerais."
 ],
 "Professora titular da Universidade Estadual Vale do Acaraú e doutora em Geografia Humana pela USP. Investiga a reestruturação industrial das cidades médias do Nordeste e o papel das universidades no desenvolvimento urbano e regional.": [
  "Full professor at Universidade Estadual Vale do Acaraú with a PhD in human geography from USP. She studies industrial restructuring in medium-sized cities in northeastern Brazil and the role of universities in urban and regional development.",
  "Profesora titular de la Universidade Estadual Vale do Acaraú y doctora en Geografía Humana por la USP. Investiga la reestructuración industrial de las ciudades medias del Nordeste de Brasil y el papel de las universidades en el desarrollo urbano y regional."
 ],
 "Doutor em Geografia pela Unesp, integra o Programa de Pós-Graduação em Geografia da Universidade Estadual do Ceará. Pesquisa os espaços de consumo e a fragmentação socioespacial em cidades médias brasileiras.": [
  "Holds a PhD in geography from Unesp and is a member of the graduate geography program at Universidade Estadual do Ceará. He studies spaces of consumption and socio-spatial fragmentation in Brazilian medium-sized cities.",
  "Doctor en Geografía por la Unesp, integra el posgrado en Geografía de la Universidade Estadual do Ceará. Investiga espacios de consumo y fragmentación socioespacial en ciudades medias brasileñas."
 ],
 "Professor da Universidade Federal da Fronteira Sul, com doutorado em Geografia pela Unesp e pela Universidade de Avignon. Estuda a forma urbana, os imaginários sobre a cidade e a fragmentação socioespacial em cidades médias.": [
  "Professor at Universidade Federal da Fronteira Sul with a doctorate in geography from Unesp and the University of Avignon. He studies urban form, urban imaginaries and socio-spatial fragmentation in medium-sized cities.",
  "Profesor de la Universidade Federal da Fronteira Sul, con doctorado en Geografía por la Unesp y la Universidad de Aviñón. Estudia la forma urbana, los imaginarios urbanos y la fragmentación socioespacial en ciudades medias."
 ],
 "Doutor em Geografia pela Unesp, estuda a distribuição espacial do comércio e dos serviços e suas relações com a reestruturação urbana. Trabalha com análise espacial e representação cartográfica de dados econômicos.": [
  "Holds a PhD in geography from Unesp. He studies the spatial distribution of commerce and services and its links to urban restructuring. His work includes spatial analysis and mapping economic data.",
  "Doctor en Geografía por la Unesp, estudia la distribución espacial del comercio y los servicios y sus vínculos con la reestructuración urbana. Trabaja con análisis espacial y representación cartográfica de datos económicos."
 ],
 "Técnico de laboratório de Geografia no Departamento de Geografia, Turismo e Humanidades da UFSCar, no campus de Sorocaba.": [
  "Geography laboratory technician in the Department of Geography, Tourism and Humanities at UFSCar’s Sorocaba campus.",
  "Técnico de laboratorio de Geografía en el Departamento de Geografía, Turismo y Humanidades de la UFSCar, campus de Sorocaba."
 ],
 "Geógrafo formado pela Unesp e técnico de laboratório da UFSCar. Tem experiência em geotecnologias e sensoriamento remoto e interesse em geoprocessamento, climatologia e meio ambiente.": [
  "Geographer trained at Unesp and laboratory technician at UFSCar. He has experience in geospatial technologies and remote sensing, with interests in geoprocessing, climatology and the environment.",
  "Geógrafo formado en la Unesp y técnico de laboratorio de la UFSCar. Tiene experiencia en geotecnologías y teledetección e interés en geoprocesamiento, climatología y medio ambiente."
 ],
 "A ReCiMe reúne pesquisadores de diferentes países que estudam como se produz e se organiza o espaço das cidades médias. Entre os temas investigados estão as transformações do comércio e do consumo, a formação de novas centralidades e as relações entre cidades nas redes urbanas.": [
  "ReCiMe brings together researchers from different countries who study how space is produced and organized in medium-sized cities. They examine changes in commerce and consumption, the emergence of new centers and relations between cities in urban networks.",
  "La ReCiMe reúne a investigadores de distintos países que estudian cómo se produce y organiza el espacio de las ciudades medias. Investigan los cambios en el comercio y el consumo, la formación de nuevas centralidades y las relaciones entre ciudades en las redes urbanas."
 ],
 "Porte pequeno": [
  "Small size",
  "Tamaño pequeño"
 ],
 "Porte médio": [
  "Medium size",
  "Tamaño mediano"
 ],
 "Porte grande": [
  "Large size",
  "Tamaño grande"
 ],
 "Valor baixo": [
  "Low price",
  "Precio bajo"
 ],
 "Valor médio": [
  "Mid-range price",
  "Precio medio"
 ],
 "Valor alto": [
  "High price",
  "Precio alto"
 ],
 "Fones de ouvido": [
  "Headphones",
  "Auriculares"
 ],
 "Geladeiras": [
  "Refrigerators",
  "Refrigeradores"
 ],
 "Cabos de dados": [
  "Data cables",
  "Cables de datos"
 ],
 "Celulares e smartphones": [
  "Mobile phones and smartphones",
  "Celulares y smartphones"
 ],
 "Fone Bluetooth": [
  "Bluetooth headphones",
  "Auriculares Bluetooth"
 ],
 "Liquidificador": [
  "Blender",
  "Licuadora"
 ],
 "Pneu": [
  "Tire",
  "Neumático"
 ],
 "Anker Soundcore P20i preto": [
  "Anker Soundcore P20i black",
  "Anker Soundcore P20i negro"
 ],
 "Brastemp BRM46MB branca 127 V": [
  "Brastemp BRM46MB white 127 V",
  "Brastemp BRM46MB blanca 127 V"
 ],
 "USB-C para Lightning 1 m branco": [
  "USB-C to Lightning 1 m white",
  "USB-C a Lightning 1 m blanco"
 ],
 "Galaxy Fit3 prata": [
  "Galaxy Fit3 silver",
  "Galaxy Fit3 plateado"
 ],
 "Galaxy A17 4G azul 256 GB": [
  "Galaxy A17 4G blue 256 GB",
  "Galaxy A17 4G azul 256 GB"
 ],
 "Acesse a Área privada": [
  "Open the private area",
  "Accede al área privada"
 ],
 "para visualizar as unidades.": [
  "to view facilities.",
  "para ver las instalaciones."
 ],
 "Carregando unidades…": [
  "Loading facilities…",
  "Cargando instalaciones…"
 ],
 "Sessão encerrada.": [
  "Session ended.",
  "Sesión finalizada."
 ],
 "Importe a planilha em Área privada → Infraestrutura.": [
  "Import the spreadsheet in Private area → Infrastructure.",
  "Importa la hoja de cálculo en Área privada → Infraestructura."
 ],
 "Não foi possível salvar o mapa. Tente novamente.": [
  "Could not save the map. Try again.",
  "No se pudo guardar el mapa. Inténtalo de nuevo."
 ],
 "Não foi possível abrir o atlas. Recarregue a página.": [
  "Unable to open the atlas. Reload the page.",
  "No se pudo abrir el atlas. Recarga la página."
 ],
 "Air Fryer": [
  "Air fryer",
  "Freidora de aire"
 ],
 "Air fryers": [
  "Air fryers",
  "Freidoras de aire"
 ],
 "Air Fryer Britânia 11 L": [
  "Britânia 11 L air fryer",
  "Freidora de aire Britânia 11 L"
 ],
};
const uni=document.querySelector('.uni'),identity=document.createElement('div')
identity.append(...uni.childNodes)
const flags=document.createElement('div')
flags.id='languages'
uni.append(identity,flags)
const designs={
 pt:'<path fill="#009739" d="M0 0h30v20H0z"/><path fill="#ffdf00" d="M2 10 15 2l13 8-13 8z"/><circle cx="15" cy="10" r="5" fill="#002776"/><path d="M10 9q6 0 9 3" fill="none" stroke="white"/>',
 en:'<path fill="white" d="M0 0h30v20H0z"/><path stroke="#b31942" stroke-width="1.54" d="M0 .77h30M0 3.85h30M0 6.93h30M0 10h30M0 13.08h30M0 16.15h30M0 19.23h30"/><path fill="#21366b" d="M0 0h14v11H0z"/><path stroke="white" stroke-dasharray="1 1.4" d="M.5 2h13M1.5 4h12M.5 6h13M1.5 8h12M.5 10h13"/>',
 es:'<path fill="#aa151b" d="M0 0h30v20H0z"/><path fill="#f1bf00" d="M0 5h30v10H0z"/><path fill="#ac2328" d="M7 8h5v4l-2.5 2L7 12zM7 6h5v1H7z"/><path stroke="white" d="M9 9v3M6 9v4M13 9v4"/>'
}
let lang='pt'
try{const pref=localStorage.getItem('digi.language');if(Object.hasOwn(designs,pref))lang=pref}catch{}
for(const [code,name] of Object.entries({pt:'Português',en:'English',es:'Español'})){
 const b=document.createElement('button')
 b.type='button';b.lang=code;b.title=name;b.setAttribute('aria-label',name)
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 30 20">'+designs[code]+'</svg>'
 b.onclick=()=>{lang=code;try{localStorage.setItem('digi.language',lang)}catch{}apply()}
 flags.append(b)
}
function translate(s){
 if(lang==='pt'||!s)return s
 const pick=(a,b)=>lang==='en'?a:b
 const exact=k=>Object.hasOwn(dictionary,k)?pick(...dictionary[k]):null
 const v=exact(s)
 if(v)return v
 if(s.endsWith(':'))return translate(s.slice(0,-1))+':'
 if(s===s.toUpperCase()&&s.length>5){
 const key=s[0]+s.slice(1).toLowerCase()
 if(exact(key))return exact(key).toUpperCase()
 }
 if(s.startsWith('Calculamos o ganho')){
 const nums=s.match(/\d+/g)
 if(nums?.length===2)return exact('methodCounts').replace('$1',nums[0]).replace('$2',nums[1])
 }
 if(s.endsWith(' ·'))return translate(s.slice(0,-2))+' ·'
 if(s.startsWith('As rotinas do ChatGPT seguem')){
 const status=s.endsWith('inativa.')?pick('inactive','inactiva'):s.endsWith('ativa.')?pick('active','activa'):pick('unconfirmed','sin confirmar')
 return pick('ChatGPT tasks follow the schedule recorded on 22/12/2026. Latest GitHub schedule status: ','Las tareas de ChatGPT siguen la programación registrada el 22/12/2026. Estado de la programación según GitHub: ')+status+'.'
 }
 if(s.includes(' · '))return s.split(' · ').map(translate).join(' · ')
 if(s.startsWith('Valhalla e OSRM com dados de ©'))return ['Valhalla e OSRM com dados de','© colaboradores do OpenStreetMap',', amostra de rotas, 2026.'].map(translate).join(' ').replace(' ,',',')
 if(lang==='en'){
 s=s.replace(/^([\d.]+) (consultas de frete|cotações)$/,(_,n,label)=>n.replaceAll('.',',')+' '+label)
 .replace(/^R\$\s*([\d.]+),(\d{2})/,(_,n,dec)=>'R$ '+Number(n.replaceAll('.','')).toLocaleString('en-US')+'.'+dec)
 .replace(/^(\d+) de (\d+)$/,'$1 of $2')
 .replace(/^(\d+),(\d+) dia/,'$1.$2 dia')
 }
 return s.replace(/^Última rodada pública registrada em /,pick('Latest public survey recorded on ','Última ronda pública registrada el ')).replace(/^Última atualização em /,pick('Last updated on ','Última actualización el ')).replace(/^Ponto do CEP /,pick('Point for postal code ','Punto del código postal ')).replace(/^Até (\d+)$/,pick('Up to $1','Hasta $1')).replace(/^Acima de (\d+)$/,pick('Over $1','Más de $1'))
 .replace(/^(\d+) a (\d+)$/,'$1–$2').replace(/^(\d+) de 6$/,pick('$1 of 6','$1 de 6'))
 .replace(/^([\d.,]+) dia(s?)$/,pick('$1 day$2','$1 día$2'))
 .replace(/^(\d+)º em (.+)$/,(_,n,c)=>'#'+n+pick(' in ',' en ')+translate(c))
 .replace(/^Piloto$/,pick('Pilot','Piloto')).replace(/^em breve$/,pick('coming soon','próximamente'))
 .replace(/^(\d+) municípios da Região Metropolitana de Sorocaba$/,pick('$1 municipalities in the Sorocaba Metropolitan Area','$1 municipios de la Región Metropolitana de Sorocaba'))
 .replace(/^1 município selecionado$/,pick('1 municipality selected','1 municipio seleccionado'))
 .replace(/^(\d+) municípios selecionados$/,pick('$1 municipalities selected','$1 municipios seleccionados'))
 .replace(/^(\d+) municípios$/,pick('$1 municipalities','$1 municipios'))
 .replace(/ consultas de frete$/,pick(' shipping quotes',' consultas de envío')).replace(/ CEPs distintos$/,pick(' distinct postal codes',' códigos postales distintos'))
 .replace(/ pontos cadastrados/,pick(' registered points',' puntos registrados')).replace(/ no recorte\)/,pick(' in view)',' en el área)'))
 .replace(/ pontos$/,pick(' points',' puntos')).replace(/ logradouros$/,pick(' streets',' calles'))
 .replace('Ipea e ViaCEP',pick('Ipea and ViaCEP','Ipea y ViaCEP')).replace(/^Referência rural$/,pick('Rural reference','Referencia rural'))
 .replace(/ com frete grátis$/,pick(' with free shipping',' con envío gratis')).replace(/ com frete pago$/,pick(' with paid shipping',' con envío de pago'))
 .replace(/ com ambas as opções$/,pick(' with both options',' con ambas opciones')).replace(/ com antecipação$/,pick(' with earlier delivery',' con entrega anticipada'))
 .replace(/^Currículo Lattes de /,pick('Lattes CV of ','Currículum Lattes de '))
 .replace(/ cotações$/,pick(' quotes',' cotizaciones')).replace(/ cotação$/,pick(' quote',' cotización'))
 .replace(/^(\d+) de (\d+) unidades no recorte\.$/,pick('$1 of $2 facilities in view.','$1 de $2 instalaciones en el área.'))
}
const originals=new WeakMap(),attrs=['title','aria-label','placeholder','alt']
function update(node,key){
 const value=key?node.getAttribute(key):node.data
 if(!value?.trim())return
 let rec=originals.get(node)
 if(!rec){rec={};originals.set(node,rec)}
 const source=rec[key]?.output===value?rec[key].source:value
 const output=source.replace(/\S[\s\S]*\S|\S/,translate)
 rec[key]={source,output}
 if(output!==value){if(key)node.setAttribute(key,output);else node.data=output}
}
function visit(node){
 if(node.nodeType===3){update(node,'');return}
 if(node.nodeType!==1||node.matches('script,style,svg,#languages,textarea,canvas'))return
 for(const a of attrs)if(node.hasAttribute(a))update(node,a)
 for(const child of node.childNodes)visit(child)
}
function apply(){
 document.documentElement.lang=lang==='pt'?'pt-BR':lang
 document.title='Digi.Urb | '+({pt:'Observatório do consumo digital',en:'Digital Consumption Observatory',es:'Observatorio del consumo digital'})[lang]
 for(const b of flags.children)b.setAttribute('aria-pressed',String(b.lang===lang))
 visit(document.body)
}
apply()
new MutationObserver(records=>{
 for(const r of records){
 if(!r.target.isConnected)continue
 if(r.type==='attributes')update(r.target,r.attributeName)
 else if(r.type==='characterData')update(r.target,'')
 else for(const child of r.addedNodes)visit(child)
 }
}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs})
return translate
})()
