const digiText=(()=>{
const dictionary={
"Nos setores habitados, a cor suaviza as estimativas das agências do município em uma grade de 200 m. Cada valor recebe peso inversamente proporcional ao quadrado da distância até a agência. Os pontos mostram as unidades e a consulta informa o total da área de influência da agência mais próxima. O modelo não considera travessias, rede viária, atendimento em municípios vizinhos, capacidade da unidade, preferências de compra ou volume real de encomendas.": [
  "In inhabited tracts, estimates for agencies within each municipality are interpolated on a 200 m grid using inverse squared distance. Points mark agencies. Selecting a location shows the total population of the nearest agency’s catchment. The model excludes crossings, road networks, service in neighboring municipalities, agency capacity, shopping preferences and actual parcel volume.",
  "En los sectores habitados, las estimaciones de las agencias del municipio se interpolan en una cuadrícula de 200 m por distancia inversa al cuadrado. Los puntos indican agencias. La consulta muestra el total del área de influencia de la agencia más cercana. El modelo excluye cruces, red vial, servicios en municipios vecinos, capacidad, preferencias de compra y volumen real de paquetes."
 ],
 "Estimativa de população · IBGE 2022 · Digi.Urb 2026": [
  "Population estimate · IBGE 2022 · Digi.Urb 2026",
  "Estimación de población · IBGE 2022 · Digi.Urb 2026"
 ],
 "Limites das áreas de influência": [
  "Catchment boundaries",
  "Límites de las áreas de influencia"
 ],
 "Clique no mapa ou escolha uma agência para consultar sua área de influência.": [
  "Click the map or select an agency to see its catchment.",
  "Pulse el mapa o elija una agencia para ver su área de influencia."
 ],
 "O vermelho indica menos moradores por agência e o azul indica mais.": [
  "Red indicates fewer residents per agency and blue indicates more.",
  "El rojo indica menos habitantes por agencia y el azul indica más."
 ],
 "Pontos indicam agências. Cinza indica setores sem moradores ou sem estimativa.": [
  "Dots mark agencies. Gray indicates tracts without residents or estimates.",
  "Los puntos indican agencias. El gris indica sectores sin habitantes o sin estimación."
 ],
 "Pontos indicam agências.": [
  "Dots mark agencies.",
  "Los puntos indican agencias."
 ],
"População potencial por agência": [
  "Potential population per agency",
  "Población potencial por agencia"
 ],
 "Cada agência recebe a parcela do município mais próxima dela em linha reta (polígono de Voronoi). Quando um setor censitário atravessa várias áreas, dividimos seus moradores proporcionalmente à área de cada parte, supondo distribuição uniforme dentro do setor. O arredondamento preserva o total de habitantes do município.": [
  "Each agency is assigned the part of its municipality closest to it in a straight line (Voronoi polygon). Residents of census tracts spanning multiple polygons are split in proportion to area, assuming a uniform distribution within each tract. Rounding preserves municipal totals.",
  "A cada agencia se le asigna la parte del municipio más cercana en línea recta (polígono de Voronoi). Los habitantes de sectores censales que cruzan varias áreas se reparten en proporción a la superficie de cada parte, suponiendo una distribución uniforme dentro del sector. El redondeo conserva el total municipal."
 ],
 "O modelo usa o Censo 2022 e 153 agências com coordenadas no cadastro de dezembro de 2026. Uma agência de Itapetininga ficou de fora por falta de coordenada validada. Municípios sem agências georreferenciadas ficam em cinza. Onde há só uma agência mapeada, ela recebe a população de todo o município.": [
  "The model uses the 2022 Census and 153 agencies geolocated in December 2026. One agency in Itapetininga lacked validated coordinates and was excluded. Municipalities without geolocated agencies appear in gray. A single mapped agency receives the entire municipal population.",
  "El modelo usa el Censo 2022 y 153 agencias georreferenciadas del registro de diciembre de 2026. Se excluyó una agencia en Itapetininga sin coordenadas validadas. Los municipios sin agencias georreferenciadas aparecen en gris. Si hay una sola agencia, se le asigna toda la población municipal."
 ],
 "A área do círculo representa a população potencial. O modelo não considera travessias, rede viária, atendimento em municípios vizinhos, capacidade da unidade, preferências de compra ou volume real de encomendas.": [
  "Circle area represents potential population. The model excludes crossings, road networks, services in adjacent municipalities, agency capacity, shopping preferences and actual parcel volumes.",
  "El área del círculo representa la población potencial. El modelo no considera cruces, red vial, atención en municipios vecinos, capacidad de las agencias, preferencias de compra ni volumen real de paquetes."
 ],
 "População por agência": [
  "Population per agency",
  "Población por agencia"
 ],
 "Moradores potenciais": [
  "Potential residents",
  "Residentes potenciales"
 ],
 "Voronoi municipal · IBGE 2022 · Digi.Urb 2026": [
  "Municipal Voronoi · IBGE 2022 · Digi.Urb 2026",
  "Voronoi municipal · IBGE 2022 · Digi.Urb 2026"
 ],
 "Áreas de influência": [
  "Catchment areas",
  "Áreas de influencia"
 ],
 "Consultar agência": [
  "Select agency",
  "Consultar agencia"
 ],
 "Clique em uma área ou escolha uma agência para consultar a estimativa.": [
  "Click an area or select an agency to view its estimate.",
  "Pulse un área o seleccione una agencia para ver la estimación."
 ],
 "habitantes por agência": [
  "residents per agency",
  "habitantes por agencia"
 ],
 "Menor e maior estimativa": [
  "Lowest and highest estimates",
  "Estimaciones mínima y máxima"
 ],
 "A área do círculo indica o número estimado de moradores por agência.": [
  "Circle area shows estimated residents per agency.",
  "El área del círculo indica la población estimada por agencia."
 ],
 "Proximidade em linha reta dentro do município. Cinza indica ausência de dados.": [
  "Straight-line distance within municipal boundaries. Gray indicates missing data.",
  "Distancia en línea recta dentro del municipio. El gris indica falta de datos."
 ],
 "setores com contribuição": [
  "contributing tracts",
  "sectores que aportan población"
 ],
 "População municipal": [
  "Municipal population",
  "Población municipal"
 ],
 "Média municipal": [
  "Municipal average",
  "Media municipal"
 ],
"Agências em raio de 1 km": [
  "Agencies within 1 km",
  "Agencias en un radio de 1 km"
 ],
 "Por 10 mil habitantes · Distância em linha reta": [
  "Per 10,000 residents · Straight-line distance",
  "Por 10 mil habitantes · Distancia en línea recta"
 ],
 "Clique em um setor para ver o raio de 1 km e o cálculo.": [
  "Click a tract to see its 1 km radius and calculation.",
  "Pulse un sector para ver el radio de 1 km y el cálculo."
 ],
 "Taxa por 10 mil moradores estimados no círculo. Branco indica zero agências cadastradas. Cinza indica dados insuficientes.": [
  "Rate per 10,000 estimated residents in the circle. White means no registered agencies. Gray means insufficient data.",
  "Tasa por 10 mil habitantes estimados en el círculo. Blanco indica cero agencias registradas. Gris indica datos insuficientes."
 ],
 "mediana dos setores": [
  "median across tracts",
  "mediana de los sectores"
 ],
 "setores sem agência no raio": [
  "tracts without an agency in range",
  "sectores sin agencia en el radio"
 ],
 "Cobertura parcial": [
  "Partial coverage",
  "Cobertura parcial"
 ],
 "Agências no raio": [
  "Agencies in range",
  "Agencias en el radio"
 ],
 "Moradores no raio": [
  "Residents in range",
  "Habitantes en el radio"
 ],
 "No raio móvel de 1 km, cada setor com moradores recebe uma taxa local. Centramos o círculo no ponto de referência do setor e usamos um ponto interno se a referência cair fora do polígono. Contamos as agências a até 1 km em linha reta, dividimos pela população estimada no círculo e multiplicamos por 10 mil.": [
  "Each inhabited tract receives a local rate. The 1 km circle is centered at the tract reference point or an interior point if the reference falls outside. We divide the agency count within 1 km in a straight line by estimated residents in the circle and multiply by 10,000.",
  "Cada sector habitado recibe una tasa local. Centramos el círculo de 1 km en el punto de referencia del sector o en un punto interior si la referencia queda fuera. Dividimos el número de agencias a 1 km o menos en línea recta por los habitantes estimados en el círculo y multiplicamos por 10 mil."
 ],
 "Para estimar a população, ponderamos os moradores de cada setor pela proporção da área dentro do círculo, supondo distribuição uniforme. Incluímos municípios vizinhos da base mesmo quando o filtro os oculta. Os círculos podem se sobrepor. A mediana atribui o mesmo peso a cada setor com estimativa.": [
  "We weight tract populations by the fraction of area inside the circle, assuming uniform distribution. Neighboring municipalities in the study are included even when filtered out. Circles may overlap. Each tract with an estimate has equal weight in the median.",
  "Ponderamos la población según la fracción de área de cada sector dentro del círculo, suponiendo una distribución uniforme. Incluimos los municipios vecinos del estudio aunque el filtro los oculte. Los círculos pueden superponerse. Cada sector con estimación tiene el mismo peso en la mediana."
 ],
 "Usamos 153 das 154 agências cadastradas. Falta uma coordenada validada em Itapetininga. Sinalizamos círculos com mais de 1% da área fora da cobertura, inclusive no litoral. Poucos moradores podem gerar taxas elevadas. A distância em linha reta não considera barreiras nem trajetos a pé.": [
  "We use 153 of 154 registered agencies. One location in Itapetininga is unverified. Circles with over 1% of their area outside coverage are flagged, including on the coast. Small populations can produce high rates. Straight-line distance ignores barriers and walking routes.",
  "Usamos 153 de 154 agencias. Falta validar una ubicación en Itapetininga. Señalamos los círculos con más del 1% de área fuera de cobertura, incluso en la costa. Pocos habitantes pueden generar tasas elevadas. La distancia en línea recta ignora barreras y rutas a pie."
 ],
"Agências por 10 mil habitantes": [
  "Agencies per 10,000 residents",
  "Agencias por 10 mil habitantes"
 ],
 "Acessibilidade às agências": [
  "Access to agencies",
  "Accesibilidad a las agencias"
 ],
 "Agências equivalentes por 10 mil hab.": [
  "Equivalent agencies per 10,000 residents",
  "Agencias equivalentes por 10 mil hab."
 ],
 "Sem dados": [
  "No data",
  "Sin datos"
 ],
 "Tempo a pé": [
  "Walking time",
  "Tiempo a pie"
 ],
 "Estimativa por setor": [
  "Estimate by census tract",
  "Estimación por sector"
 ],
 "Municípios · IBGE 2022 · Digi.Urb 2026": [
  "Municipalities · IBGE 2022 · Digi.Urb 2026",
  "Municipios · IBGE 2022 · Digi.Urb 2026"
 ],
 "por 10 mil habitantes": [
  "per 10,000 residents",
  "por 10 mil habitantes"
 ],
 "agências": [
  "agencies",
  "agencias"
 ],
 "municípios com registros": [
  "municipalities with records",
  "municipios con registros"
 ],
 "com acesso estimado": [
  "with estimated access",
  "con acceso estimado"
 ],
 "agências na malha": [
  "agencies on the network",
  "agencias en la red"
 ],
 "Índice por 10 mil habitantes": [
  "Index per 10,000 residents",
  "Índice por 10 mil habitantes"
 ],
 "Estimativa em malha de 50 m. Clique em um setor.": [
  "50 m grid estimate. Click a tract.",
  "Estimación en malla de 50 m. Haga clic en un sector."
 ],
 "Clique no município para consultar a taxa.": [
  "Click a municipality to see its rate.",
  "Haga clic en un municipio para ver su tasa."
 ],
 "Agências listadas por município. Municípios sem registros ficam sem dados.": [
  "Agencies listed by municipality. Municipalities without records are marked as missing data.",
  "Agencias por municipio. Los municipios sin registros aparecen sin datos."
 ],
 "2SFCA · Média das células viárias do setor. Branco indica acesso zero no cenário. Cinza indica dados insuficientes.": [
  "2SFCA · Average across street cells in the tract. White indicates zero modeled access. Gray indicates insufficient data.",
  "2SFCA · Media de las celdas viales del sector. Blanco indica acceso nulo en el escenario. Gris indica datos insuficientes."
 ],
 "Município sem registros": [
  "No records for this municipality",
  "Municipio sin registros"
 ],
 "Setor sem moradores": [
  "Uninhabited tract",
  "Sector sin habitantes"
 ],
 "Sem cobertura viária": [
  "No road data",
  "Sin cobertura vial"
 ],
 "Disponibilidade e acessibilidade às agências": [
  "Agency availability and accessibility",
  "Disponibilidad y accesibilidad de las agencias"
 ],
 "A taxa municipal divide o número de agências listadas em dezembro de 2026 pela população do Censo 2022 e multiplica o resultado por 10 mil. Atribuímos cada unidade ao município cadastrado. Excluímos depósitos e centros de distribuição. Nos municípios sem registros, a cobertura é incerta.": [
  "We divide the agencies listed in December 2026 by the 2022 census population of the registered municipality and multiply by 10,000. Warehouses and distribution centers are excluded. Coverage is uncertain where no agencies were recorded.",
  "Dividimos el número de agencias registradas en diciembre de 2026 por la población censada en 2022 en el municipio de registro y multiplicamos por 10 mil. Se excluyen depósitos y centros de distribución. La cobertura es incierta en municipios sin registros."
 ],
 "O índice de acessibilidade (2SFCA) considera 5, 10 ou 15 minutos a pé a 4,8 km/h. Para cada agência, dividimos 10 mil pela população estimada dentro do alcance. Em cada célula, somamos as contribuições das agências alcançáveis. O mapa mostra a média por setor, em agências equivalentes por 10 mil habitantes. Cada agência tem o mesmo peso.": [
  "The 2SFCA index models 5, 10 or 15 minutes on foot at 4.8 km/h. Each agency contributes 10,000 divided by its estimated catchment population. We sum the contributions of reachable agencies at each cell and average these values by tract. The unit is equivalent agencies per 10,000 residents. Each agency has equal weight.",
  "El índice 2SFCA considera 5, 10 o 15 minutos a pie a 4,8 km/h. Cada agencia aporta 10 mil divididos por la población estimada a su alcance. Sumamos las contribuciones de las agencias accesibles en cada celda y calculamos la media por sector, en agencias equivalentes por 10 mil habitantes. Cada agencia tiene el mismo peso."
 ],
 "Distribuímos os moradores de cada setor igualmente entre suas células viárias de 50 m. Calculamos os menores percursos entre centros de células vizinhas, inclusive diagonais, somando a distância de ligação da agência à malha. A rede considera o recorte regional completo, mesmo ao filtrar municípios. Pode haver efeitos de borda.": [
  "We spread tract residents evenly across its 50 m street cells. Shortest paths join adjacent cell centers, including diagonals, plus the distance from the agency to the grid. The network covers the full region even when filtering municipalities. Edge effects are possible.",
  "Distribuimos la población de cada sector por igual entre sus celdas viales de 50 m. Las rutas más cortas unen centros de celdas adyacentes, incluso en diagonal, más la distancia de la agencia a la malla. La red cubre la región completa incluso al filtrar municipios. Puede haber efectos de borde."
 ],
 "Das 154 unidades listadas, 151 entraram no cálculo de caminhada. Uma em Itapetininga não tem coordenada validada. Uma em Sorocaba e outra em Piedade ficaram a mais de 150 m da malha. Os setores sem moradores, sem células viárias ou em municípios sem registros ficam em cinza. Branco indica índice zero no modelo.": [
  "Of 154 listed agencies, 151 entered the walking model. One in Itapetininga lacks validated coordinates. One in Sorocaba and one in Piedade are more than 150 m from the network. Gray indicates no residents, no street cells or a municipality without records. White means zero modeled access.",
  "De 154 agencias, 151 entraron en el cálculo. Una de Itapetininga no tiene coordenadas validadas. Una de Sorocaba y otra de Piedade distan más de 150 m de la red. El gris indica sectores sin habitantes, sin celdas viales o en municipios sin registros. El blanco indica índice cero en el modelo."
 ],
 "O percentual no painel estima a parcela de moradores que alcança ao menos uma agência no tempo escolhido. A base considera apenas a população dos setores com estimativa. Os filtros territoriais alteram o resumo, sem recalcular as rotas ou eliminar agências vizinhas.": [
  "The panel estimates the share of residents reaching at least one agency within the selected time, using only residents of tracts with estimates. Filters change the summary without recalculating paths or excluding neighboring agencies.",
  "El panel estima el porcentaje de habitantes que alcanza al menos una agencia en el tiempo elegido. Solo incluye la población de sectores con estimaciones. Los filtros cambian el resumen sin recalcular trayectos ni excluir agencias vecinas."
 ],
 "A malha de ruas do atlas (IBGE em SP e © OpenStreetMap em RJ) é aproximada. A grade pode conectar vias separadas ou omitir caminhos, calçadas, travessias e barreiras. Os tempos são cenários exploratórios. O índice não mede capacidade de atendimento nem prazo de entrega.": [
  "The street network (IBGE in SP and © OpenStreetMap in RJ) is approximate. The grid may connect separate streets or omit paths, sidewalks, crossings and barriers. Times are exploratory scenarios. The index does not measure service capacity or delivery times.",
  "La red vial (IBGE en SP y © OpenStreetMap en RJ) es aproximada. La malla puede conectar vías separadas u omitir caminos, aceras, cruces y barreras. Los tiempos son escenarios exploratorios. El índice no mide capacidad de atención ni plazos de entrega."
 ],
"População absoluta": ["Total population", "Población absoluta"], "Densidade demográfica": ["Population density", "Densidad de población"], "Representação da população": ["Population display", "Representación de la población"], "Menor → maior concentração relativa": ["Lower → higher relative concentration", "Menor → mayor concentración relativa"], "A área do círculo indica a intensidade estimada no ponto de referência do setor. Não representa uma contagem de empresas.": ["Circle area shows estimated intensity at the tract reference point. It does not count businesses.", "El área del círculo indica la intensidad estimada en el punto de referencia del sector. No representa un recuento de empresas."], "Clique no mapa para consultar um setor.": ["Click the map to inspect a census tract.", "Haga clic en el mapa para consultar un sector."], "Setores sem moradores ficam sem círculo.": ["Uninhabited tracts have no circle.", "Los sectores sin habitantes quedan sin círculo."], "Círculos indicam agências, losangos indicam depósitos e quadrados indicam outras funções. A cor identifica a especialidade.": ["Circles mark agencies, diamonds mark warehouses and squares mark other functions. Color identifies the specialty.", "Los círculos indican agencias, los rombos depósitos y los cuadrados otras funciones. El color identifica la especialidad."], "◆ Distribuição e armazenagem": ["◆ Distribution and storage", "◆ Distribución y almacenamiento"],

"Opacidade": ["Opacity", "Opacidad"], "Microempresas": ["Microenterprises", "Microempresas"], "Médias e grandes empresas": ["Medium and large businesses", "Medianas y grandes empresas"], "Todas as empresas (síntese)": ["All sizes combined", "Síntesis de todos los tamaños"], "Empresas · Sorocaba e Votorantim": ["Businesses · Sorocaba and Votorantim", "Empresas · Sorocaba y Votorantim"], "Média das intensidades relativas dos três grupos.": ["Mean relative intensity of the three groups.", "Media de las intensidades relativas de los tres grupos."], "Amplie para ver mais setores. Clique em um símbolo para consultar a população.": ["Zoom in for more census tracts. Select a symbol to see the population.", "Amplíe para ver más sectores. Seleccione un símbolo para consultar la población."], "IBGE · Censo 2022": ["IBGE · 2022 Census", "IBGE · Censo 2022"], "moradores": ["residents", "habitantes"], "Carregando camadas…": ["Loading layers…", "Cargando capas…"],

"Recorte geográfico": ["Geographic extent", "Recorte geográfico"], "Distribuição da população": ["Population distribution", "Distribución de la población"], "Concentração empresarial": ["Business concentration", "Concentración empresarial"], "Camadas experimentais de Sorocaba e Votorantim.": ["Experimental layers for Sorocaba and Votorantim.", "Capas experimentales de Sorocaba y Votorantim."], "População e empresas disponíveis apenas em Sorocaba e Votorantim.": ["Population and business layers only cover Sorocaba and Votorantim.", "Población y empresas disponibles solo en Sorocaba y Votorantim."], "Pequenas empresas": ["Small businesses", "Pequeñas empresas"], "Porte das empresas": ["Business size", "Tamaño de las empresas"], "Opacidade da população": ["Population opacity", "Opacidad de la población"], "Opacidade das empresas": ["Business opacity", "Opacidad de las empresas"], "Habitantes por setor": ["Residents per census tract", "Habitantes por sector"], "Isolinhas mais espessas indicam maior concentração relativa.": ["Thicker contours indicate higher relative concentration.", "Las isolíneas más gruesas indican mayor concentración relativa."], "Média das intensidades relativas das duas pranchas. Inclui grandes empresas.": ["Average relative intensity of both maps. Includes large businesses.", "Media de la intensidad relativa de los dos mapas. Incluye grandes empresas."], "Seleção de símbolos conforme o zoom. Censo 2022.": ["Symbols vary by zoom level. 2022 Census.", "Selección de símbolos según el zoom. Censo 2022."], "Sorocaba e Votorantim · Leitura aproximada das pranchas de Melo (2026). Uso exploratório.": ["Sorocaba and Votorantim · Approximation from maps by Melo (2026). Exploratory use.", "Sorocaba y Votorantim · Lectura aproximada de los mapas de Melo (2026). Uso exploratorio."], "Concentração de unidades ativas": ["Concentration of active establishments", "Concentración de establecimientos activos"], "CONCENTRAÇÃO DE UNIDADES ATIVAS": ["CONCENTRATION OF ACTIVE ESTABLISHMENTS", "CONCENTRACIÓN DE ESTABLECIMIENTOS ACTIVOS"], "Concentração de unidades baixadas": ["Concentration of deregistered establishments", "Concentración de establecimientos dados de baja"], "CONCENTRAÇÃO DE UNIDADES BAIXADAS": ["CONCENTRATION OF DEREGISTERED ESTABLISHMENTS", "CONCENTRACIÓN DE ESTABLECIMIENTOS DADOS DE BAJA"], "Unidades da Federação": ["Federal units", "Unidades federativas"], "Rodovias federais": ["Federal highways", "Carreteras federales"], "Rodovias estaduais": ["State highways", "Carreteras estatales"], "Unidades ativas": ["Active establishments", "Establecimientos activos"], "🟠 Unidades ativas": ["🟠 Active establishments", "🟠 Establecimientos activos"], "Unidades baixadas": ["Deregistered establishments", "Establecimientos dados de baja"], "◯ Unidades baixadas": ["◯ Deregistered establishments", "◯ Establecimientos dados de baja"], "Aproxime para ver as rodovias a partir do zoom 5.": ["Zoom in to level 5 to view highways.", "Acérquese al nivel 5 para ver las carreteras."], "Trechos com sigla BR ou estadual no OpenStreetMap. A cobertura varia com o zoom.": ["Sections with BR or state codes in OpenStreetMap. Coverage varies by zoom level.", "Tramos con siglas BR o estatales en OpenStreetMap. La cobertura varía según el zoom."], "Situação cadastral e função logística são atributos distintos.": ["Registration status and logistics function are distinct attributes.", "La situación registral y la función logística son atributos distintos."], "Cadastro de estabelecimentos · 2026": ["Business registry · 2026", "Registro de establecimientos · 2026"], "Limites estaduais · IBGE 2022": ["State boundaries · IBGE 2022", "Límites estatales · IBGE 2022"], "Traço escuro · Rodovias federais": ["Dark lines · Federal highways", "Línea oscura · Carreteras federales"], "Traço claro · Rodovias estaduais": ["Light lines · State highways", "Línea clara · Carreteras estatales"], "Menor → maior concentração na vista atual. Raio de 44 px.": ["Lower → higher concentration in the current view. Radius of 44 px.", "Menor → mayor concentración en la vista actual. Radio de 44 px."], "Cadastro de estabelecimentos · Posições aproximadas. A situação cadastral não confirma a operação de um CD.": ["Business registry · Approximate locations. Registration status does not confirm that a distribution center operates at this site.", "Registro de establecimientos · Ubicaciones aproximadas. La situación registral no confirma el funcionamiento de un centro de distribución."],

"Vamos conversar?":["Let’s talk", "¿Hablamos?"],
"Você tem interesse nas transformações das cidades, no comércio digital ou nas experiências de quem trabalha com entregas?":["Are you interested in how cities change, online shopping or the experiences of delivery workers?", "¿Te interesan los cambios en las ciudades, el comercio digital o las experiencias de quienes trabajan en el reparto?"],
"Queremos ouvir você. Se é pesquisador, estudante, entregador ou simplesmente tem interesse pelo tema, entre em contato conosco. Compartilhe suas experiências, dúvidas ou propostas de colaboração.":["We’d love to hear from you. Whether you’re a researcher, a student, a delivery worker or simply curious, get in touch. Share your experiences, questions or ideas for working together.", "Queremos escucharte. Si investigas, estudias, haces entregas o simplemente te interesa el tema, escríbenos. Comparte tus experiencias, dudas o propuestas de colaboración."],
"Entrar em contato":["Get in touch", "Contáctanos"],
"Escolha onde escrever sua mensagem.":["Choose where to write your message.", "Elige dónde escribir tu mensaje."],
"Aplicativo de e-mail":["Email app", "Aplicación de correo"],
"Compartilhe sua experiência":["Share your experience", "Comparte tu experiencia"],
"Os botões abrem seu aplicativo de e-mail. Revise a mensagem e toque em Enviar.":["These buttons open your email app. Review your message and tap Send.", "Estos botones abren tu aplicación de correo. Revisa el mensaje y pulsa Enviar."],
"Coordenador do Observatório Digi.Urb":["Digi.Urb Observatory coordinator", "Coordinador del Observatorio Digi.Urb"],
"Copiar e-mail":["Copy email address", "Copiar correo electrónico"],
"E-mail copiado.":["Email address copied.", "Correo copiado."],
"Endereço selecionado. Use a opção Copiar.":["Address selected. Choose Copy.", "Dirección seleccionada. Elige Copiar."],
"O que acontece entre o clique e a entrega?":["What happens between the click and the delivery?", "¿Qué pasa entre el clic y la entrega?"],
"Quando compramos pela internet, estamos acostumados a consultar o preço do frete e o prazo de entrega. Mas você já se perguntou por que uma mesma mercadoria pode chegar mais rápido ou custar menos para quem mora em outro bairro?":["When we shop online, we usually check how much shipping costs and when our order will arrive. But have you ever wondered why someone in another neighborhood might get the same item sooner or pay less for delivery?", "Cuando compramos por internet, solemos consultar el costo del envío y el plazo de entrega. Pero ¿alguna vez te has preguntado por qué alguien que vive en otro barrio puede recibir el mismo producto antes o pagar menos por el envío?"],
"É a partir de questões como essa que nasce o":["Questions like these inspired", "De preguntas como esta nace el"],
". Nosso interesse é entender como as plataformas digitais transformam as cidades, as relações entre elas e o cotidiano das pessoas.":[". We want to understand how digital platforms change cities, the connections between them and people’s everyday lives.", ". Nos interesa entender cómo las plataformas digitales transforman las ciudades, las relaciones entre ellas y la vida cotidiana de las personas."],
"Uma das nossas principais preocupações é a chamada":["One of our main interests is the", "Uno de los temas que más nos interesan es la llamada"],
"última milha":["last mile", "última milla"],
", o trecho final do percurso de uma mercadoria até chegar às mãos de quem a comprou.":[", the final stretch of a product’s journey into the hands of the person who bought it.", ", el último tramo del recorrido de un producto hasta llegar a manos de quien lo compró."],
"É nesse percurso que encontramos os entregadores, suas vivências, os caminhos que escolhem, as dificuldades que enfrentam e as estratégias que desenvolvem para realizar seu trabalho. Interessa-nos conhecer a cidade também pelo olhar de quem a percorre diariamente.":["Along the way, we meet delivery workers and learn about their experiences, the routes they choose, the difficulties they face and the strategies they develop to get the job done. We want to see the city through the eyes of the people who travel its streets every day.", "En ese recorrido conocemos a quienes hacen las entregas, sus vivencias, los caminos que eligen, las dificultades que enfrentan y las estrategias que desarrollan para realizar su trabajo. Nos interesa conocer la ciudad también a través de la mirada de quienes la recorren a diario."],
"Afinal, entregar uma mercadoria envolve muito mais do que vencer distâncias. Envolve lidar com o trânsito, as condições das ruas, a segurança, os prazos estabelecidos pelas plataformas e as particularidades de cada bairro.":["After all, making a delivery involves much more than covering a distance. It means navigating traffic, dealing with road conditions and safety concerns, meeting deadlines set by platforms and getting to know the quirks of each neighborhood.", "Al fin y al cabo, entregar un producto implica mucho más que recorrer una distancia. Supone lidiar con el tráfico, el estado de las calles, la seguridad, los plazos que fijan las plataformas y las particularidades de cada barrio."],
"Por meio de mapas, dados, entrevistas e acompanhamento dos trajetos dos entregadores, buscamos entender como o comércio digital participa das transformações das cidades e como essas transformações são vivenciadas de diferentes maneiras pelas pessoas.":["Through maps, data, interviews and time spent accompanying delivery workers on their routes, we explore how online shopping helps shape cities and how people experience those changes in different ways.", "A través de mapas, datos, entrevistas y recorridos junto a quienes hacen las entregas, buscamos entender cómo el comercio digital contribuye a transformar las ciudades y cómo las personas viven esos cambios de distintas maneras."],
"O Digi.Urb é desenvolvido na Universidade Federal de São Carlos (UFSCar), campus Sorocaba, em diálogo com a Rede de Pesquisadores sobre Cidades Médias (ReCiMe).":["Digi.Urb is based at the Sorocaba campus of the Federal University of São Carlos (UFSCar) and works in dialogue with the Network of Researchers on Intermediate Cities (ReCiMe).", "Digi.Urb se desarrolla en el campus de Sorocaba de la Universidad Federal de São Carlos (UFSCar), en diálogo con la Red de Investigadores sobre Ciudades Medias (ReCiMe)."],
'Carregando arruamento…':['Loading streets…','Cargando calles…'],
'Vias vetoriais indisponíveis. Exibindo a imagem de reserva.':['Vector roads unavailable. Showing the backup image.','Red vial vectorial no disponible. Se muestra la imagen de respaldo.'],
'Fotos disponíveis na Plataforma Lattes do CNPq.':['Available photos from the CNPq Lattes Platform.','Fotos disponibles en la Plataforma Lattes del CNPq.'],
'Esquema de amostragem · anéis de 5 km':['Sampling diagram · 5 km rings','Esquema de muestreo · anillos de 5 km'],
'Ver perfil':['View profile','Ver perfil'],
'Início':['Home','Inicio'],'Sobre':['About','Acerca de'],'Contato':['Contact','Contacto'],'Acessar':['Open','Acceder'],'Acessar observatório':['Open observatory','Acceder al observatorio'],'Matriz de produtos':['Product matrix','Matriz de productos'],'Produtos monitorados':['Monitored products','Productos monitoreados'],'Imagens ilustrativas.':['Illustrative images.','Imágenes ilustrativas.'],'Voltar ao início':['Back to home','Volver al inicio'],'Coordenação':['Coordination','Coordinación'],'Departamento de Geografia, Turismo e Humanidades':['Department of Geography, Tourism and Humanities','Departamento de Geografía, Turismo y Humanidades'],'Observatório do consumo digital':['Digital Consumption Observatory','Observatorio del consumo digital'],'Como o endereço muda o prazo e o preço de uma entrega?':['How does your address affect delivery times and costs?','¿Cómo influye la dirección en los plazos y precios de entrega?'],'O Digi.Urb investiga a geografia do consumo digital. Comparamos as opções de frete oferecidas pelo Plataforma A para diferentes produtos e localidades.':['Digi.Urb explores the geography of digital consumption. We compare Plataforma A shipping options across products and places.','Digi.Urb estudia la geografía del consumo digital. Comparamos las opciones de envío de Plataforma A para distintos productos y lugares.'],'Os mapas mostram as condições oferecidas no momento da consulta. Os prazos são estimativas da plataforma.':['Maps show the offers available at the time of collection. Delivery times are platform estimates.','Los mapas muestran las ofertas disponibles en el momento de la consulta. Los plazos son estimaciones de la plataforma.'],
"Com oferta": ["With offers", "Con oferta"], "Localidade a conferir": ["Location to verify", "Localidad por verificar"], "Teste de 24/12/2026 · um CEP por município da região. A coluna de localidades inclui ofertas em que o nome retornado difere do município cadastrado. Os erros ficam fora das ofertas.": ["Test on 24/12/2026 · one postal code per municipality in the region. Locations to verify are offers with a different place name. Errors are excluded from offers.", "Prueba del 24/12/2026 · un código postal por municipio de la región. Las localidades por verificar incluyen ofertas con un nombre diferente al municipio registrado. Los errores se excluyen de las ofertas."],"AMOSTRA DE ENDEREÇOS": ["ADDRESS SAMPLE", "MUESTRA DE DIRECCIONES"], "Amostra preliminar · fretes em validação": ["Preview · no shipping quotes shown", "Vista previa · sin cotizaciones de envío"], "Sub-região": ["Subregion", "Subregión"], "Todas": ["All", "Todas"], "Distância viária": ["Road distance", "Distancia vial"], "Pontos da amostra": ["Sample points", "Puntos de la muestra"], "Todas as faixas": ["All distance bands", "Todas las franjas"], "Baixar cobertura CSV": ["Download coverage CSV", "Descargar cobertura CSV"], "Centro de referência": ["Reference center", "Centro de referencia"], "Grade de 1 km · cor pela faixa central da célula.": ["1 km grid · color shows the middle distance band in each cell.", "Cuadrícula de 1 km · color según la franja central de cada celda."], "Cesta de referência · sem cotações regionais validadas.": ["Reference basket · no validated regional survey yet.", "Cesta de referencia · sin ronda regional validada."], "Ver amostra": ["View sample", "Ver muestra"], "Amostras do Rio de Janeiro": ["Rio de Janeiro samples", "Muestras de Río de Janeiro"], "Endereços": ["Addresses", "Direcciones"], "Origem": ["Origin", "Origen"], "Teste de frete · CSV": ["Shipping test · CSV", "Prueba de envío · CSV"], "Selecionamos 20 endereços residenciais por faixa viária de 5 km, com prioridade para municípios ainda sem pontos, diversidade de CEPs e dispersão espacial. Cada CEP contará uma vez por anúncio na consulta de frete.": ["We selected 20 residential addresses per 5 km road distance band, prioritizing municipalities without points, postal code diversity and spatial dispersion. Each postal code counts once per listing.", "Seleccionamos 20 direcciones residenciales por franja vial de 5 km, priorizando municipios sin puntos, diversidad de códigos postales y dispersión espacial. Cada código contará una vez por anuncio."], "O cálculo parte do centro de Volta Redonda ou de Angra dos Reis. Usamos a menor distância em uma rede viária dirigida do OpenStreetMap, com acesso ao nó mais próximo em até 120 m. São aproximações, sem travessias marítimas ou validação de todas as restrições de conversão. Localidades insulares ficam fora desta etapa.": ["Distances start in central Volta Redonda or Angra dos Reis. We calculate shortest paths on a directed OpenStreetMap road network with a maximum distance of 120 m to the nearest node. Estimates exclude sea crossings and do not account for every turn restriction. Islands are excluded at this stage.", "El cálculo parte del centro de Volta Redonda o Angra dos Reis. Usamos la distancia mínima en una red vial dirigida de OpenStreetMap, con hasta 120 m al nodo más cercano. Las estimaciones excluyen cruces marítimos y no validan todas las restricciones de giro. Esta etapa excluye las islas."], "O mapa agrupa os pontos em células de 1 km. CEPs do CNEFE 2022 ainda precisam de validação postal. A seleção de uma sub-região ou município filtra a amostra original.": ["The map groups points in 1 km cells. Postal codes from CNEFE 2022 still need validation. Selecting a subregion or municipality filters the original sample.", "El mapa agrupa los puntos en celdas de 1 km. Los códigos del CNEFE 2022 requieren validación postal. La selección de una subregión o municipio filtra la muestra original."],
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
 "Foram consultados seis anúncios do Plataforma A em 197 CEPs da Região Metropolitana de Sorocaba. As 1.182 cotações registram promessas de entrega domiciliar naquele momento. A origem dos pacotes, o percurso do transportador e a entrega efetiva permanecem desconhecidos. A consulta semanal usa os mesmos anúncios e destinos. A Administração permite uma rodada adicional.": [
  "We checked six Plataforma A listings for 197 postal codes (CEPs) in the Sorocaba Metropolitan Area. The 1,182 quotes record home delivery promises at the time of the survey. Package origins, carrier routes and actual delivery dates are unknown. Weekly checks use the same listings and destinations. Administrators can run an additional survey.",
  "Consultamos seis anuncios de Plataforma A en 197 códigos postales (CEP) de la Región Metropolitana de Sorocaba. Las 1.182 cotizaciones registran las promesas de entrega a domicilio de ese momento. Se desconocen el origen de los paquetes, el recorrido del transportista y la entrega efectiva. La consulta semanal utiliza los mismos anuncios y destinos. Administración permite una ronda adicional."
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
 "Verificando acesso…": [
  "Checking access…",
  "Verificando acceso…"
 ],
 "Acesso aos dados da pesquisa": [
  "Research data access",
  "Acceso a los datos de investigación"
 ],
 "Digite a senha para consultar e exportar as coordenadas exatas dos 500 pontos.": [
  "Enter your password to view and export the exact coordinates of all 500 points.",
  "Introduce la contraseña para consultar y exportar las coordenadas exactas de los 500 puntos."
 ],
 "Crie sua senha": [
  "Create your password",
  "Crea tu contraseña"
 ],
 "No primeiro acesso, escolha uma senha de 12 a 128 caracteres. Guarde-a em um local seguro.": [
  "On your first visit, choose a password of 12 to 128 characters. Keep it safe.",
  "En el primer acceso, elige una contraseña de 12 a 128 caracteres. Guárdala en un lugar seguro."
 ],
 "Senha": [
  "Password",
  "Contraseña"
 ],
 "Confirme a senha": [
  "Confirm password",
  "Confirma la contraseña"
 ],
 "Criar senha e entrar": [
  "Create password and sign in",
  "Crear contraseña e ingresar"
 ],
 "Entrar": [
  "Sign in",
  "Ingresar"
 ],
 "A sessão termina após 15 minutos.": [
  "The session ends after 15 minutes.",
  "La sesión finaliza después de 15 minutos."
 ],
 "As senhas não coincidem.": [
  "Passwords do not match.",
  "Las contraseñas no coinciden."
 ],
 "Senha incorreta.": [
  "Incorrect password.",
  "Contraseña incorrecta."
 ],
 "Sessão encerrada. Entre novamente.": [
  "Session ended. Sign in again.",
  "Sesión finalizada. Vuelve a ingresar."
 ],
 "Carregando os dados protegidos…": [
  "Loading protected data…",
  "Cargando datos protegidos…"
 ],
 "Encerrando sessão…": [
  "Signing out…",
  "Cerrando sesión…"
 ],
 "Falha na coleta.": [
  "Data collection failed.",
  "Error de recolección."
 ],
 "Todos os produtos": [
  "All products",
  "Todos los productos"
 ],
 "Digite o CEP": [
  "Enter postal code",
  "Introduce el código postal"
 ],
 "Exportar seleção": [
  "Export selection",
  "Exportar selección"
 ],
 "O código abre o anúncio no Plataforma A. Latitude e longitude indicam o ponto da amostra em graus decimais (WGS 84). Selecione o ponto para consultar suas coordenadas. O mapa geral mostra apenas a célula de 1 km. A cotação vale para todo o CEP.": [
  "The code opens the Plataforma A listing. Latitude and longitude locate the sample point in decimal degrees (WGS 84). Select a point to view its coordinates. The overview map shows only the 1 km cell. The quote applies to the entire postal code.",
  "El código abre el anuncio en Plataforma A. La latitud y longitud indican el punto de muestra en grados decimales (WGS 84). Selecciona un punto para ver sus coordenadas. El mapa general muestra solo la celda de 1 km. La cotización se aplica a todo el código postal."
 ],
 "O traço indica ausência de oferta ou de comparação aplicável.": [
  "A dash indicates no applicable offer or comparison.",
  "El guion indica que no hay oferta o comparación aplicable."
 ],
 "Exportar pontos dos CEPs filtrados": [
  "Export points for filtered postal codes",
  "Exportar puntos de los códigos filtrados"
 ],
 "Baixar CSV da coleta": [
  "Download survey CSV",
  "Descargar CSV de la consulta"
 ],
 "Todas as opções domiciliares": [
  "All home delivery options",
  "Todas las opciones a domicilio"
 ],
 "Anúncio": [
  "Listing",
  "Anuncio"
 ],
 "Ponto": [
  "Point",
  "Punto"
 ],
 "Hora": [
  "Time",
  "Hora"
 ],
 "Data grátis": [
  "Free delivery date",
  "Fecha sin cargo"
 ],
 "Data paga": [
  "Paid delivery date",
  "Fecha con cargo"
 ],
 "Ganho (dias)": [
  "Days saved",
  "Días ahorrados"
 ],
 "R$/dia": [
  "R$/day",
  "R$/día"
 ],
 "Dados da pesquisa · 500 pontos": [
  "Research data · 500 points",
  "Datos de investigación · 500 puntos"
 ],
 "Pilotos anteriores": [
  "Earlier pilots",
  "Pilotos anteriores"
 ],
 "Sair da área privada": [
  "Sign out",
  "Cerrar sesión"
 ],
 "Selecione o período": [
  "Select period",
  "Selecciona el período"
 ],
 "Infraestrutura": [
  "Infrastructure",
  "Infraestructura"
 ],
 "Histórico": [
  "History",
  "Historial"
 ],
 "Administração": [
  "Administration",
  "Administración"
 ],
 "Baixar modelo XLS": [
  "Download XLS template",
  "Descargar plantilla XLS"
 ],
 "Use a primeira aba da planilha. Preencha": [
  "Use the first worksheet. Fill in",
  "Usa la primera hoja. Completa"
 ],
 "Nome": [
  "Name",
  "Nombre"
 ],
 "Tipo": [
  "Type",
  "Tipo"
 ],
 "e": [
  "and",
  "y"
 ],
 ". Para o tipo, use Agência, CD, Depósito ou Outro.": [
  ". For type, enter Agência, CD, Depósito or Outro.",
  ". Para el tipo, escribe Agência, CD, Depósito u Outro."
 ],
 "Endereço é opcional. Para exibir a unidade no mapa, preencha Latitude e Longitude em graus decimais, com ponto ou vírgula.": [
  "Address is optional. To display a facility on the map, enter latitude and longitude in decimal degrees using a period or comma.",
  "La dirección es opcional. Para ver la instalación en el mapa, indica latitud y longitud en grados decimales con punto o coma."
 ],
 "Selecionar planilha": [
  "Select spreadsheet",
  "Seleccionar hoja de cálculo"
 ],
 "· XLS ou XLSX · até 5 MB e 5.000 unidades": [
  "· XLS or XLSX · up to 5 MB and 5,000 facilities",
  "· XLS o XLSX · hasta 5 MB y 5.000 instalaciones"
 ],
 "Consultando cadastro…": [
  "Loading records…",
  "Consultando registros…"
 ],
 "Salvar infraestrutura": [
  "Save infrastructure",
  "Guardar infraestructura"
 ],
 "Cancelar": [
  "Cancel",
  "Cancelar"
 ],
 "Prévia da importação": [
  "Import preview",
  "Vista previa de la importación"
 ],
 "Cadastro atual": [
  "Current records",
  "Registro actual"
 ],
 "Nenhuma unidade cadastrada.": [
  "No facilities registered.",
  "No hay instalaciones registradas."
 ],
 "Endereço": [
  "Address",
  "Dirección"
 ],
 "Mapa": [
  "Map",
  "Mapa"
 ],
 "Sem coordenadas": [
  "No coordinates",
  "Sin coordenadas"
 ],
 "No recorte": [
  "Inside area",
  "Dentro del área"
 ],
 "Fora do recorte": [
  "Outside area",
  "Fuera del área"
 ],
 "Verificando planilha…": [
  "Checking spreadsheet…",
  "Verificando hoja de cálculo…"
 ],
 "Cadastro salvo.": [
  "Records saved.",
  "Registro guardado."
 ],
 "Ver infraestrutura no mapa": [
  "Show infrastructure on map",
  "Ver infraestructura en el mapa"
 ],
 "Plataforma A · rodadas semanais e extras": [
  "Plataforma A · weekly and extra surveys",
  "Plataforma A · rondas semanales y adicionales"
 ],
 "Horário de Brasília. As datas de entrega são estimativas do Plataforma A.": [
  "Brasília time. Delivery dates are Plataforma A estimates.",
  "Hora de Brasilia. Las fechas de entrega son estimaciones de Plataforma A."
 ],
 "Carregando…": [
  "Loading…",
  "Cargando…"
 ],
 "Google Brasil · revisão mensal": [
  "Google Brazil · monthly review",
  "Google Brasil · revisión mensual"
 ],
 "A matriz de referência é mantida separada da série mensal.": [
  "The reference matrix is kept separate from the monthly series.",
  "La matriz de referencia se mantiene separada de la serie mensual."
 ],
 "Ver matriz e fontes": [
  "View matrix and sources",
  "Ver matriz y fuentes"
 ],
 "Rodada": [
  "Survey",
  "Ronda"
 ],
 "Anúncios": [
  "Listings",
  "Anuncios"
 ],
 "Consultas": [
  "Queries",
  "Consultas"
 ],
 "Substituições": [
  "Replacements",
  "Sustituciones"
 ],
 "Nenhuma": [
  "None",
  "Ninguna"
 ],
 "Indisponível": [
  "Unavailable",
  "No disponible"
 ],
 "Termo": [
  "Term",
  "Término"
 ],
 "Índice": [
  "Index",
  "Índice"
 ],
 "Tentar novamente": [
  "Try again",
  "Volver a intentar"
 ],
 "Fechar": [
  "Close",
  "Cerrar"
 ],
 "Camada histórica": [
  "Historical layer",
  "Capa histórica"
 ],
 "Atualizar Plataforma A": [
  "Update Plataforma A",
  "Actualizar Plataforma A"
 ],
 "Atualizar Google": [
  "Update Google",
  "Actualizar Google"
 ],
 "Publicar mapas": [
  "Publish maps",
  "Publicar mapas"
 ],
 "Baixar matriz CSV": [
  "Download matrix CSV",
  "Descargar matriz CSV"
 ],
 "Atualizar status": [
  "Refresh status",
  "Actualizar estado"
 ],
 "Atlas público": [
  "Public atlas",
  "Atlas público"
 ],
 "As coletas no GitHub validam os resultados antes de publicar. “Publicar mapas” republica a última versão do repositório. A infraestrutura, as coordenadas exatas e as rodadas privadas ficam fora dessa publicação.": [
  "GitHub validates survey results before publication. “Publish maps” republishes the latest repository version. Infrastructure, exact coordinates and private surveys are excluded.",
  "GitHub valida los resultados antes de publicar. «Publicar mapas» vuelve a publicar la última versión del repositorio. Se excluyen la infraestructura, las coordenadas exactas y las rondas privadas."
 ],
 "Token granular do GitHub": [
  "Fine-grained GitHub token",
  "Token granular de GitHub"
 ],
 "Use apenas o repositório antoniobernardes/digiurb, com permissão de leitura e escrita em Actions. O token é usado para este envio e não fica salvo.": [
  "Use only the antoniobernardes/digiurb repository with read and write access to Actions. The token is used once and is not saved.",
  "Usa solo el repositorio antoniobernardes/digiurb con permiso de lectura y escritura en Actions. El token se usa una vez y no se guarda."
 ],
 "Criar token no GitHub": [
  "Create token on GitHub",
  "Crear token en GitHub"
 ],
 "Confirmar": [
  "Confirm",
  "Confirmar"
 ],
 "Executar diretamente no GitHub": [
  "Run directly on GitHub",
  "Ejecutar directamente en GitHub"
 ],
 "Abrir atlas público": [
  "Open public atlas",
  "Abrir atlas público"
 ],
 "Próximas atualizações": [
  "Upcoming updates",
  "Próximas actualizaciones"
 ],
 "Horário de Brasília": [
  "Brasília time",
  "Hora de Brasilia"
 ],
 "Execuções e erros": [
  "Runs and errors",
  "Ejecuciones y errores"
 ],
 "Somente erros": [
  "Errors only",
  "Solo errores"
 ],
 "Todas as execuções": [
  "All runs",
  "Todas las ejecuciones"
 ],
 "Sem confirmação": [
  "Unconfirmed",
  "Sin confirmar"
 ],
 "Última leitura": [
  "Last checked",
  "Última consulta"
 ],
 "Rotina": [
  "Task",
  "Rutina"
 ],
 "Frequência": [
  "Frequency",
  "Frecuencia"
 ],
 "Toda segunda-feira": [
  "Every Monday",
  "Todos los lunes"
 ],
 "Data": [
  "Date",
  "Fecha"
 ],
 "Operação": [
  "Operation",
  "Operación"
 ],
 "Situação": [
  "Status",
  "Estado"
 ],
 "Detalhes": [
  "Details",
  "Detalles"
 ],
 "Nenhum erro nos registros disponíveis.": [
  "No errors in available records.",
  "No hay errores en los registros disponibles."
 ],
 "Sem registros disponíveis.": [
  "No records available.",
  "Sin registros disponibles."
 ],
 "Consultar seis anúncios em 197 CEPs e publicar somente uma rodada completa.": [
  "Check six listings for 197 postal codes and publish only a complete survey.",
  "Consultar seis anuncios en 197 códigos postales y publicar solo una ronda completa."
 ],
 "Consultar os 30 dias completos anteriores. A cesta de anúncios segue sujeita à revisão.": [
  "Check the previous 30 full days. The basket of listings remains subject to review.",
  "Consultar los 30 días completos anteriores. La cesta de anuncios sigue sujeta a revisión."
 ],
 "Solicitar uma nova publicação dos mapas validados, sem iniciar coleta.": [
  "Request republication of validated maps without starting a survey.",
  "Solicitar otra publicación de los mapas validados sin iniciar una consulta."
 ],
 "Enviando solicitação ao GitHub…": [
  "Sending request to GitHub…",
  "Enviando solicitud a GitHub…"
 ],
 "Solicitação aceita.": [
  "Request accepted.",
  "Solicitud aceptada."
 ],
 "Acompanhar execução": [
  "Track run",
  "Seguir ejecución"
 ],
 "Confira o andamento abaixo.": [
  "Check progress below.",
  "Consulta el progreso abajo."
 ],
 "Entre com sua conta autorizada para acessar a área privada.": [
  "Sign in with your authorized account to access the private area.",
  "Inicia sesión con tu cuenta autorizada para acceder al área privada."
 ],
 "Acesso alterado em outra janela. Reabra a aba.": [
  "Access changed in another window. Reopen the tab.",
  "El acceso cambió en otra ventana. Vuelve a abrir la pestaña."
 ],
 "Aguarde alguns minutos antes de tentar novamente.": [
  "Wait a few minutes before trying again.",
  "Espera unos minutos antes de volver a intentarlo."
 ],
 "Digite sua senha na aba Área privada.": [
  "Enter your password in the Private area tab.",
  "Introduce tu contraseña en la pestaña Área privada."
 ],
 "Período indisponível.": [
  "Period unavailable.",
  "Período no disponible."
 ],
 "Tente sair novamente.": [
  "Try signing out again.",
  "Intenta cerrar sesión de nuevo."
 ],
 "Use de 12 a 128 caracteres.": [
  "Use 12 to 128 characters.",
  "Usa entre 12 y 128 caracteres."
 ],
 "Área privada indisponível. Tente novamente.": [
  "Private area unavailable. Try again.",
  "Área privada no disponible. Inténtalo de nuevo."
 ],
 "Não foi possível acessar o serviço de atualização.": [
  "Could not reach the update service.",
  "No se pudo acceder al servicio de actualización."
 ],
 "Não foi possível conferir as rodadas públicas.": [
  "Could not check public surveys.",
  "No se pudieron verificar las rondas públicas."
 ],
 "Requer atenção": [
  "Needs attention",
  "Requiere atención"
 ],
 "A conferir": [
  "Pending verification",
  "Por verificar"
 ],
 "previsão": [
  "expected time",
  "previsión"
 ],
 "horário configurado": [
  "scheduled time",
  "hora programada"
 ],
 "Primeira segunda-feira do mês": [
  "First Monday of the month",
  "Primer lunes del mes"
 ],
 "Ver execução": [
  "View run",
  "Ver ejecución"
 ],
 "Última consulta disponível": [
  "Latest available query",
  "Última consulta disponible"
 ],
 "Interesse relativo no Google Shopping, de 0 a 100.": [
  "Relative interest on Google Shopping, from 0 to 100.",
  "Interés relativo en Google Shopping, de 0 a 100."
 ],
 "Sem ranking mensal validado. A consulta de 22/12/2026 retornou HTTP 429.": [
  "No validated monthly ranking. The query on 22/12/2026 returned HTTP 429.",
  "Sin clasificación mensual validada. La consulta del 22/12/2026 devolvió HTTP 429."
 ],
 "Escolha uma planilha XLS ou XLSX de até 5 MB.": [
  "Choose an XLS or XLSX file up to 5 MB.",
  "Elige un archivo XLS o XLSX de hasta 5 MB."
 ],
 "Não foi possível encerrar a sessão. Reabra a aba e tente sair novamente.": [
  "Could not sign out. Reopen the tab and try again.",
  "No se pudo cerrar la sesión. Vuelve a abrir la pestaña e inténtalo de nuevo."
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
 "Concluída": [
  "Completed",
  "Completada"
 ],
 "Falhou": [
  "Failed",
  "Falló"
 ],
 "Cancelada": [
  "Canceled",
  "Cancelada"
 ],
 "Tempo esgotado": [
  "Timed out",
  "Tiempo agotado"
 ],
 "Na fila": [
  "Queued",
  "En cola"
 ],
 "Solicitada": [
  "Requested",
  "Solicitada"
 ],
 "Pendente": [
  "Pending",
  "Pendiente"
 ],
 "Aguardando": [
  "Waiting",
  "En espera"
 ],
 "Em andamento": [
  "In progress",
  "En curso"
 ],
 "Ignorada": [
  "Skipped",
  "Omitida"
 ],
 "Falha ao iniciar": [
  "Failed to start",
  "Error al iniciar"
 ],
 "Sem acesso ao índice público. Mantidos os períodos disponíveis.": [
  "Public index unavailable. Available periods retained.",
  "Sin acceso al índice público. Se mantienen los períodos disponibles."
 ]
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
 b.innerHTML='<img width=22 height=15 alt="" src="intro/'+({pt:'br',en:'gb',es:'es'})[code]+'.png">'
 b.onclick=()=>{lang=code;try{localStorage.setItem('digi.language',lang)}catch{}apply()}
 flags.append(b)
}
Object.assign(dictionary,{
 "Só hexagonal":["Hexagonal only","Solo hexagonal"],
 "Só radial":["Radial only","Solo radial"],
 "células selecionadas":["selected cells","celdas seleccionadas"],
 "Malhas municipais":["Municipal boundaries","Límites municipales"],
 "O que investigamos": [
  "What we study",
  "Qué investigamos"
 ],
 "Buscamos entender como o comércio digital transforma as cidades e por que o prazo e o preço de uma entrega variam de um bairro para outro. Nosso interesse está na última milha, o trecho final do percurso da mercadoria até quem a recebe.": [
  "We study how online shopping changes cities and why delivery times and costs vary across neighborhoods. We focus on the last mile, the final stage of a parcel’s journey to its recipient.",
  "Buscamos entender cómo el comercio digital transforma las ciudades y por qué los plazos y los costos de entrega varían entre barrios. Nos interesa la última milla, el tramo final del recorrido de la mercancía hasta quien la recibe."
 ],
 "Seleção dos produtos": [
  "Product selection",
  "Selección de productos"
 ],
 "Consideramos o interesse de busca no Google, o porte e o preço dos produtos. Essa seleção permite investigar como as características das mercadorias influenciam as condições de entrega.": [
  "We consider Google search interest, product size and price to study how product characteristics affect delivery options.",
  "Consideramos el interés de búsqueda en Google, el tamaño y el precio de los productos para estudiar cómo sus características influyen en las condiciones de entrega."
 ],
 "Seleção dos endereços": [
  "Address selection",
  "Selección de direcciones"
 ],
"Combinamos a amostra radial, organizada por faixas de distância ao centro urbano, com uma grade hexagonal de 1 km entre centros. Em cada célula habitada, selecionamos o domicílio elegível mais próximo do centro da célula. Os CEPs compartilhados entram apenas uma vez na lista de consultas por anúncio. A seleção de um endereço não comprova a oferta de entrega.": ["We combine radial sampling by distance from the urban center with a hexagonal grid at 1 km center spacing. We select the eligible household closest to the center of each inhabited cell. Shared postal codes enter the query list once per listing. Selection does not establish delivery availability.", "Combinamos el muestreo radial por franjas de distancia al centro urbano con una malla hexagonal de 1 km entre centros. En cada celda habitada elegimos la vivienda elegible más cercana al centro de la celda. Cada código postal compartido se consulta una vez por anuncio. La selección no confirma que haya entregas."], "Amostragem · 500 m": ["Sampling · 500 m", "Muestreo · 500 m"], "Ocultar amostra": ["Hide sample", "Ocultar muestra"], "Conjunta": ["Combined", "Conjunta"], "Ambas na mesma célula": ["Both in the same cell", "Ambas en la misma celda"], "Células selecionadas. O frete reflete apenas as cotações disponíveis.": ["Selected cells. Shipping estimates use available quotes only.", "Celdas seleccionadas. Los envíos reflejan solo las cotizaciones disponibles."], "Não foi possível carregar a amostra.": ["Could not load the sample.", "No se pudo cargar la muestra."], "Seleção amostral · CNEFE e Digi.Urb": ["Sample · CNEFE and Digi.Urb", "Muestra · CNEFE y Digi.Urb"], "Amostragem conjunta": ["Combined sampling", "Muestreo conjunto"], "Grade de 500 m e série radial. Os novos CEPs aguardam validação postal e viária.": ["500 m grid and radial series. New postal codes await postal and road access checks.", "Malla de 500 m y serie radial. Los nuevos códigos requieren validación postal y vial."], "Todas as regiões": ["All regions", "Todas las regiones"], "Endereços · CSV": ["Addresses · CSV", "Direcciones · CSV"], "Fila por CEP e anúncio · CSV": ["Queue by postal code and listing · CSV", "Cola por código postal y anuncio · CSV"], "Radial e hexagonal": ["Radial and hexagonal", "Radial y hexagonal"], "Células em comum": ["Shared cells", "Celdas en común"],
 "Coleta dos dados": [
  "Data collection",
  "Recopilación de datos"
 ],
 "Simulamos compras no Plataforma A e registramos os prazos e os valores dos fretes oferecidos para cada CEP. Ao repetir as consultas para os mesmos anúncios e destinos, acompanhamos as mudanças ao longo do tempo.": [
  "We simulate purchases on Plataforma A and record delivery times and shipping costs for each postal code. Repeating queries for the same listings and destinations lets us track changes over time.",
  "Simulamos compras en Plataforma A y registramos los plazos y costos de envío para cada código postal. Al repetir las consultas para los mismos anuncios y destinos, observamos los cambios a lo largo del tiempo."
 ],
 "Temporalidades e custos": [
  "Delivery times and costs",
  "Tiempos y costos"
 ],
 "Comparamos o frete grátis com o pago para saber se pagar pelo frete antecipa a entrega e quanto custa cada dia ganho. Assim, investigamos como as plataformas atribuem preço ao tempo e como essa relação varia pela cidade.": [
  "We compare free and paid shipping to see whether paying brings delivery forward and how much each day saved costs. This helps us study how platforms price time and how that varies across the city.",
  "Comparamos el envío gratuito con el de pago para saber si pagar adelanta la entrega y cuánto cuesta cada día ganado. Así estudiamos cómo las plataformas ponen precio al tiempo y cómo varía esa relación en la ciudad."
 ],
 "Representação cartográfica": [
  "Mapping",
  "Representación cartográfica"
 ],
 "Os mapas sintetizam as ofertas válidas pela mediana de cada indicador por CEP. Para estimar os valores entre os pontos consultados, usamos a interpolação espacial, considerando a acessibilidade pelas vias e a distribuição dos domicílios.": [
  "Maps summarize valid offers using the median of each indicator by postal code. We estimate values between sampled points through spatial interpolation that accounts for road access and household distribution.",
  "Los mapas resumen las ofertas válidas mediante la mediana de cada indicador por código postal. Estimamos los valores entre los puntos consultados mediante interpolación espacial, considerando la accesibilidad vial y la distribución de las viviendas."
 ],
 "Infraestrutura logística": [
  "Logistics infrastructure",
  "Infraestructura logística"
 ],
 "Investigamos como centros de distribuição, depósitos, agências e pontos de apoio se articulam à circulação das mercadorias. A proximidade de uma instalação ao destino não permite determinar de onde saiu a encomenda.": [
  "We study how distribution centers, warehouses, agencies and support facilities contribute to the movement of goods. Proximity to a facility does not establish where a parcel came from.",
  "Estudiamos cómo los centros de distribución, depósitos, agencias y puntos de apoyo intervienen en la circulación de mercancías. La proximidad de una instalación al destino no permite identificar el origen del paquete."
 ],
 "A última milha e os entregadores": [
  "The last mile and delivery workers",
  "La última milla y los repartidores"
 ],
 "Queremos conhecer a cidade pelo olhar de quem faz as entregas. Que caminhos os entregadores escolhem? Onde precisam esperar? Como lidam com os obstáculos e os prazos das plataformas?": [
  "We want to understand the city through the eyes of delivery workers. Which routes do they choose? Where do they have to wait? How do they deal with obstacles and platform deadlines?",
  "Queremos conocer la ciudad desde la perspectiva de quienes hacen las entregas. ¿Qué rutas eligen? ¿Dónde tienen que esperar? ¿Cómo afrontan los obstáculos y los plazos de las plataformas?"
 ],
 "O projeto Last Miles prevê entrevistas, diários de percurso, acompanhamento de jornadas e registro de trajetos. Essas atividades dependem do consentimento dos participantes e da aprovação ética aplicável, com proteção de suas identidades.": [
  "Last Miles plans to use interviews, travel diaries, observation of work shifts and route tracking. These activities require participant consent, applicable ethics approval and safeguards for participants’ identities.",
  "El proyecto Last Miles prevé entrevistas, diarios de recorrido, acompañamiento de jornadas y registro de trayectos. Estas actividades requieren el consentimiento de los participantes, la aprobación ética correspondiente y la protección de sus identidades."
 ],
 "Interpretação e limites dos dados": [
  "Interpreting the data and its limits",
  "Interpretación y límites de los datos"
 ],
 "Os prazos são previsões da plataforma e podem diferir do tempo real de entrega. As manchas mostram estimativas que dependem da distribuição da amostra. Uma área sem estimativa pode ter atendimento, mesmo que faltem dados para representá-lo.": [
  "Platform estimates may differ from actual delivery times. Shaded areas show estimates that depend on the distribution of the sample. Delivery may be available even where data are insufficient to map it.",
  "Los plazos previstos por la plataforma pueden diferir del tiempo real de entrega. Las manchas representan estimaciones que dependen de la distribución de la muestra. Puede haber servicio incluso donde faltan datos para representarlo."
 ],
 "Protocolo técnico": [
  "Technical protocol",
  "Protocolo técnico"
 ],
 "Fontes de dados e ferramentas": [
  "Data sources and tools",
  "Fuentes de datos y herramientas"
 ],
 "Produtos e fretes": [
  "Products and shipping",
  "Productos y envíos"
 ],
 "Endereços e cartografia": [
  "Addresses and mapping",
  "Direcciones y cartografía"
 ],
 "Rotas e visualização": [
  "Routing and visualization",
  "Rutas y visualización"
 ],
 "Esquema de amostragem": [
  "Sampling diagram",
  "Esquema de muestreo"
 ],
 "Faixas de distância e pontos consultados": [
  "Distance bands and sampled points",
  "Franjas de distancia y puntos consultados"
 ]
})
Object.assign(dictionary,{
 "Assistir ao vídeo de apresentação": [
  "Watch the introduction",
  "Ver el vídeo de presentación"
 ],
 "Acessar Mapas": [
  "Explore maps",
  "Acceder a mapas"
 ],
 "Fechar vídeo": [
  "Close video",
  "Cerrar vídeo"
 ],
 "Vídeo de apresentação": [
  "Introductory video",
  "Vídeo de presentación"
 ],
 "Voltar aos mapas": [
  "Back to maps",
  "Volver a mapas"
 ],
 "Grade pública · 1 km": [
  "Public grid · 1 km",
  "Cuadrícula pública · 1 km"
 ],
 "Camadas e filtros": [
  "Layers and filters",
  "Capas y filtros"
 ],
 "Filtros": [
  "Filters",
  "Filtros"
 ],
 "Tema do mapa": [
  "Map theme",
  "Tema del mapa"
 ],
 "Mapa claro": [
  "Light map",
  "Mapa claro"
 ],
 "Mapa escuro": [
  "Dark map",
  "Mapa oscuro"
 ],
 "Exportar mapas": [
  "Export maps",
  "Exportar mapas"
 ],
 "Baixar síntese CSV": [
  "Download summary CSV",
  "Descargar resumen CSV"
 ],
 "Baixar síntese municipal": [
  "Download municipal summary",
  "Descargar resumen municipal"
 ],
 "Brasil": [
  "Brazil",
  "Brasil"
 ],
 "Sem indicador": [
  "No indicator",
  "Sin indicador"
 ],
 "Amostragem hexagonal": [
  "Hexagonal sampling",
  "Muestreo hexagonal"
 ],
 "Amostragem hexagonal e radial": [
  "Hexagonal and radial sampling",
  "Muestreo hexagonal y radial"
 ],
 "Amostragem radial": [
  "Radial sampling",
  "Muestreo radial"
 ],
 "O desenho amostral em validação combina a amostra radial, organizada por faixas de distância ao centro urbano, com uma grade hexagonal de 1 km entre centros. Em cada célula habitada, selecionamos o domicílio elegível mais próximo do centro da célula. Os CEPs compartilhados entram apenas uma vez na lista de consultas por anúncio. A seleção de um endereço não comprova a oferta de entrega.": [
  "The sampling design under validation combines radial sampling in distance bands from the urban centre with a hexagonal grid spaced 1 km between centres. In each inhabited cell, we select the eligible household nearest its centre. Shared postal codes are queried only once per listing. Selecting an address does not prove delivery availability.",
  "El diseño muestral en validación combina la muestra radial por franjas de distancia al centro urbano con una cuadrícula hexagonal de 1 km entre centros. En cada celda habitada se selecciona el hogar elegible más cercano a su centro. Los códigos postales compartidos se consultan una sola vez por anuncio. Seleccionar una dirección no demuestra la disponibilidad de entrega."
 ],
 "Digi.Urb — celular, entregador e vista aérea da cidade": [
  "Digi.Urb — phone, courier and aerial view of the city",
  "Digi.Urb — teléfono, repartidor y vista aérea de la ciudad"
 ],
 "Contato com o Observatório": [
  "Contact the Observatory",
  "Contacto con el Observatorio"
 ],
 "Relato de experiência na última milha": [
  "Last-mile experience",
  "Experiencia en la última milla"
 ],
 "Pontos de amostragem": [
  "Sampling points",
  "Puntos de muestreo"
 ],
 "Células candidatas do CNEFE na grade de 1 km. O frete reflete as cotações históricas disponíveis.": [
  "Candidate CNEFE cells on the 1 km grid. Shipping estimates reflect available historical quotes.",
  "Celdas candidatas del CNEFE en la cuadrícula de 1 km. El envío refleja las cotizaciones históricas disponibles."
 ],
 "Os pontos de amostragem estão temporariamente indisponíveis.": [
  "Sampling points are temporarily unavailable.",
  "Los puntos de muestreo no están disponibles temporalmente."
 ],
 "Selecione uma região": [
  "Select a region",
  "Seleccione una región"
 ],
 "Região alterada": [
  "Region changed",
  "Región modificada"
 ],
 "Arruamento RJ": [
  "RJ street network",
  "Red vial de Río de Janeiro"
 ],
 "Base regional indisponível": [
  "Regional data unavailable",
  "Datos regionales no disponibles"
 ],
 "Base regional indisponível.": [
  "Regional data unavailable.",
  "Datos regionales no disponibles."
 ],
 "Base regional indisponível. Recarregue a página.": [
  "Regional data unavailable. Reload the page.",
  "Datos regionales no disponibles. Recargue la página."
 ],
 "Carregando cartografias…": [
  "Loading maps…",
  "Cargando mapas…"
 ],
 "Rodada parcial": [
  "Partial survey",
  "Ronda parcial"
 ],
 "Grade 200 m · IDW condicionada à acessibilidade viária · mar e ilhas excluídos.": [
  "200 m grid · IDW adjusted for road access · sea and islands excluded.",
  "Cuadrícula de 200 m · IDW según la accesibilidad vial · se excluyen el mar y las islas."
 ],
 "IBGE, CNEFE 2022, malha 2025; ViaCEP; ©": [
  "IBGE, CNEFE 2022, 2025 boundaries, ViaCEP, ©",
  "IBGE, CNEFE 2022, límites de 2025, ViaCEP, ©"
 ],
 "Carregando a rodada regional…": [
  "Loading regional survey…",
  "Cargando la ronda regional…"
 ],
 "Tentativas": [
  "Attempts",
  "Intentos"
 ],
 "Ofertas válidas": [
  "Valid offers",
  "Ofertas válidas"
 ],
 "Falhas/sem oferta": [
  "Errors/no offer",
  "Errores/sin oferta"
 ],
 "Ganho": [
  "Time saved",
  "Tiempo ahorrado"
 ],
 "Custo/dia": [
  "Cost/day",
  "Costo/día"
 ],
 "Para as manchas, somente CEPs com seis tentativas registradas entram na síntese. A amostra ainda não constitui uma rodada semanal completa.": [
  "Only postal codes with six recorded attempts contribute to the mapped estimates. The sample does not yet cover a full weekly survey.",
  "Solo los códigos postales con seis intentos registrados se incluyen en las estimaciones del mapa. La muestra aún no constituye una ronda semanal completa."
 ],
 "Ver cartografias": [
  "View maps",
  "Ver mapas"
 ],
 "Rodada regional · cotações CSV": [
  "Regional survey · quotes CSV",
  "Ronda regional · cotizaciones CSV"
 ],
 "Correções postais · CSV": [
  "Postal corrections · CSV",
  "Correcciones postales · CSV"
 ],
 "Validação postal · CSV": [
  "Postal validation · CSV",
  "Validación postal · CSV"
 ],
 "Rodada parcial · cotações verificadas e amostra de endereços protegida.": [
  "Partial survey · verified quotes and protected address sample.",
  "Ronda parcial · cotizaciones verificadas y muestra de direcciones protegida."
 ],
 "Rodada parcial: cotações não concluídas e falhas não entram nas medianas.": [
  "Partial survey. Medians exclude errors and incomplete quotes.",
  "Ronda parcial. Las medianas excluyen errores y cotizaciones incompletas."
 ],
 "Grade de 200 m · IDW condicionada à acessibilidade viária. Sem travessias marítimas.": [
  "200 m grid · IDW adjusted for road access. No sea crossings.",
  "Cuadrícula de 200 m · IDW según la accesibilidad vial. Sin cruces marítimos."
 ],
 "Arruamento: OpenStreetMap, Geofabrik, 2026.": [
  "Streets: OpenStreetMap, Geofabrik, 2026.",
  "Calles: OpenStreetMap, Geofabrik, 2026."
 ],
 "Vias: © OpenStreetMap, OpenFreeMap, OpenMapTiles.": [
  "Roads: © OpenStreetMap, OpenFreeMap, OpenMapTiles.",
  "Vías: © OpenStreetMap, OpenFreeMap, OpenMapTiles."
 ],
 "Especialidades logísticas": [
  "Logistics activities",
  "Especialidades logísticas"
 ],
 "Cada círculo representa uma unidade. A cor indica a especialidade; o número indica quantas unidades desse tipo aparecem no recorte.": [
  "Each circle represents a facility. Color indicates the activity and the number shows how many facilities of this type are in view.",
  "Cada círculo representa una unidad. El color indica la especialidad y el número indica cuántas unidades de ese tipo aparecen en el área."
 ],
 "Distribuição e armazenagem": [
  "Distribution and storage",
  "Distribución y almacenamiento"
 ],
 "Mapa nacional da infraestrutura logística": [
  "National logistics infrastructure map",
  "Mapa nacional de infraestructura logística"
 ],
 "Não foi possível carregar as unidades. Ative a camada novamente.": [
  "Failed to load facilities. Turn the layer on again.",
  "No se pudieron cargar las unidades. Vuelva a activar la capa."
 ],
 "Outras especialidades logísticas": [
  "Other logistics activities",
  "Otras especialidades logísticas"
 ],
 "Mapa nacional": [
  "National map",
  "Mapa nacional"
 ],
 "Anterior": [
  "Previous",
  "Anterior"
 ],
 "Página": [
  "Page",
  "Página"
 ],
 "Próxima": [
  "Next",
  "Siguiente"
 ],
 "Substituir todo o cadastro atual pelas unidades desta planilha?": [
  "Replace the current registry with the facilities in this spreadsheet?",
  "¿Reemplazar todo el registro actual por las unidades de esta hoja de cálculo?"
 ],
 "A leitura demorou demais. Confira a planilha.": [
  "Reading timed out. Check the spreadsheet.",
  "La lectura tardó demasiado. Revise la hoja de cálculo."
 ],
 "Falha ao ler a planilha. Confira o formato.": [
  "Could not read the spreadsheet. Check the format.",
  "No se pudo leer la hoja de cálculo. Revise el formato."
 ],
 "Exportar mapas (PNG)": [
  "Export maps (PNG)",
  "Exportar mapas (PNG)"
 ],
 "Piloto Magalu": [
  "Magalu pilot",
  "Piloto de Magalu"
 ],
 "Carregando fila protegida…": [
  "Loading protected queue…",
  "Cargando cola protegida…"
 ],
 "Ambas": [
  "Both",
  "Ambas"
 ],
 "Método": [
  "Method",
  "Método"
 ],
 "Vendedor": [
  "Seller",
  "Vendedor"
 ],
 "Entrega prevista": [
  "Estimated delivery",
  "Entrega prevista"
 ],
 "Retirada prevista": [
  "Estimated pickup",
  "Recogida prevista"
 ],
 "Abrir anúncio": [
  "Open listing",
  "Ver anuncio"
 ],
 "Baixar cotações CSV": [
  "Download quotes CSV",
  "Descargar cotizaciones CSV"
 ],
 "Baixar fila CSV": [
  "Download queue CSV",
  "Descargar cola CSV"
 ],
 "Exibir": [
  "Show",
  "Mostrar"
 ],
 "Cotados": [
  "Quoted",
  "Cotizados"
 ],
 "Cotado": [
  "Quoted",
  "Cotizado"
 ],
 "Pendentes": [
  "Pending",
  "Pendientes"
 ],
 "Todos": [
  "All",
  "Todos"
 ],
 "Consultas de controle (fora da fila)": [
  "Control queries (outside the queue)",
  "Consultas de control (fuera de la cola)"
 ],
 "Frete domiciliar": [
  "Home delivery fee",
  "Costo de envío a domicilio"
 ],
 "Prazo": [
  "Delivery time",
  "Plazo"
 ],
 "Retirada": [
  "Pickup",
  "Recogida"
 ],
 "Retirada gratuita não é frete domiciliar grátis. A ausência de informação de retirada não equivale à indisponibilidade do serviço.": [
  "Free pickup differs from free home delivery. Missing pickup information does not mean the service is unavailable.",
  "La recogida gratuita es distinta del envío gratuito a domicilio. La falta de información sobre la recogida no implica que el servicio no esté disponible."
 ],
 "Sim": [
  "Yes",
  "Sí"
 ],
 "Não": [
  "No",
  "No"
 ],
 "Status": [
  "Status",
  "Estado"
 ],
 "Consultar 1.182 fretes": [
  "Check 1,182 shipping quotes",
  "Consultar 1.182 envíos"
 ],
 "Consultar Google Brasil": [
  "Check Google Brazil",
  "Consultar Google Brasil"
 ],
 "Retomar consulta": [
  "Resume query",
  "Reanudar consulta"
 ],
 "Descartar a coleta parcial ao iniciar outra": [
  "Discard partial results when starting a new survey",
  "Descartar los datos parciales al iniciar otra ronda"
 ],
 "Consultando Google Shopping Brasil…": [
  "Checking Google Shopping Brazil…",
  "Consultando Google Shopping Brasil…"
 ],
 "Consulta concluída.": [
  "Query complete.",
  "Consulta completada."
 ],
 "A rodada exibida foi preservada.": [
  "The displayed survey was preserved.",
  "Se conservó la ronda mostrada."
 ],
 "Rodada incompleta.": [
  "Incomplete survey.",
  "Ronda incompleta."
 ],
 "Levantamento inválido.": [
  "Invalid survey.",
  "Estudio no válido."
 ],
 "Verificando a cesta fixa de seis anúncios…": [
  "Checking the fixed set of six listings…",
  "Verificando la cesta fija de seis anuncios…"
 ],
 "Conferindo 1.182 cotações e recalculando as seis camadas…": [
  "Checking 1,182 quotes and recalculating all six layers…",
  "Verificando 1.182 cotizaciones y recalculando las seis capas…"
 ],
 "Agência": [
  "Service point",
  "Agencia"
 ],
 "Centro de distribuição": [
  "Distribution center",
  "Centro de distribución"
 ],
 "Armazenagem / depósito": [
  "Storage / warehouse",
  "Almacenamiento / depósito"
 ],
 "Depósito": [
  "Warehouse",
  "Depósito"
 ],
 "Transporte rodoviário de carga": [
  "Road freight transport",
  "Transporte de carga por carretera"
 ],
 "Apoio ao transporte terrestre": [
  "Land transport support",
  "Apoyo al transporte terrestre"
 ],
 "Agenciamento de cargas": [
  "Freight forwarding",
  "Agenciamiento de cargas"
 ],
 "Organização logística de cargas": [
  "Freight logistics",
  "Logística de cargas"
 ],
 "Intermediação de serviços": [
  "Service brokerage",
  "Intermediación de servicios"
 ],
 "Representação comercial": [
  "Commercial representation",
  "Representación comercial"
 ],
 "Comércio varejista": [
  "Retail trade",
  "Comercio minorista"
 ],
 "Matriz empresarial": [
  "Head office",
  "Sede central"
 ],
 "Outro": [
  "Other",
  "Otro"
 ],
 "Unidade com CNAE de depósito. A função de centro de distribuição requer confirmação.": [
  "Classified as a warehouse under CNAE. Its role as a distribution center is unconfirmed.",
  "Unidad clasificada como depósito según la CNAE. Su función como centro de distribución está por confirmar."
 ],
 "Unidade com CNAE principal de transporte de cargas por rodovia.": [
  "Primary CNAE activity: road freight transport.",
  "Actividad CNAE principal de transporte de carga por carretera."
 ],
 "Unidade com CNAE de atividades auxiliares ao transporte terrestre.": [
  "CNAE activity: land transport support.",
  "Actividad CNAE de apoyo al transporte terrestre."
 ],
 "Unidade com CNAE de intermediação de transporte de cargas.": [
  "CNAE activity: freight brokerage.",
  "Actividad CNAE de intermediación del transporte de carga."
 ],
 "Unidade com CNAE de organização do transporte de cargas.": [
  "CNAE activity: freight logistics.",
  "Actividad CNAE de organización del transporte de carga."
 ],
 "Unidade com CNAE de intermediação ou agenciamento de serviços.": [
  "CNAE activity: service brokerage or agency.",
  "Actividad CNAE de intermediación o agencia de servicios."
 ],
 "Unidade com CNAE de representação comercial.": [
  "CNAE activity: commercial representation.",
  "Actividad CNAE de representación comercial."
 ],
 "Unidade com CNAE principal de varejo.": [
  "Primary CNAE activity: retail.",
  "Actividad CNAE principal de comercio minorista."
 ],
 "Sede identificada no cadastro nacional.": [
  "Head office identified in the national registry.",
  "Sede identificada en el registro nacional."
 ],
 "Grade de 1 km entre centros, sobre o CNEFE integral (47 municípios), e série radial preservada. Os novos CEPs aguardam validação postal e viária.": [
  "Grid with 1 km between centers, based on the full CNEFE dataset (47 municipalities). The radial series is preserved. New postal codes await postal and road validation.",
  "Cuadrícula con 1 km entre centros basada en el CNEFE completo (47 municipios). Se conserva la serie radial. Los nuevos códigos postales esperan validación postal y vial."
 ],
 "Auditoria da amostragem conjunta": [
  "Combined sample audit",
  "Auditoría de la muestra conjunta"
 ],
 "Nova seleção de 1 km sobre o CNEFE 2022 integral e malhas municipais IBGE 2025. As evidências anteriores são históricas. Nenhuma nova cotação foi incorporada.": [
  "New 1 km selection based on the full 2022 CNEFE dataset and IBGE municipal boundaries for 2025. Previous evidence is historical. No new quotes were added.",
  "Nueva selección de 1 km sobre el CNEFE 2022 completo y límites municipales del IBGE de 2025. Los registros anteriores son históricos. No se añadieron cotizaciones nuevas."
 ],
 "Todos os recortes": [
  "All study areas",
  "Todas las áreas"
 ],
 "Baixar auditoria de endereços": [
  "Download address audit",
  "Descargar auditoría de direcciones"
 ],
 "Baixar cobertura por anúncio": [
  "Download coverage by listing",
  "Descargar cobertura por anuncio"
 ],
 "Carregando auditoria…": [
  "Loading audit…",
  "Cargando auditoría…"
 ],
 "Recorte da auditoria": [
  "Audit area",
  "Área de auditoría"
 ],
 "Até 200 m da via": [
  "Within 200 m of a road",
  "Hasta 200 m de la vía"
 ],
 "Entre 200 m e 1.400 m": [
  "Between 200 and 1,400 m",
  "Entre 200 y 1.400 m"
 ],
 "Mais de 1.400 m": [
  "Over 1,400 m",
  "Más de 1.400 m"
 ],
 "Fora da máscara viária/terrestre": [
  "Outside the road/land mask",
  "Fuera de la máscara vial o terrestre"
 ],
 "Divergência postal documentada": [
  "Documented postal discrepancy",
  "Discrepancia postal documentada"
 ],
 "Falha postal arquivada": [
  "Archived postal error",
  "Error postal archivado"
 ],
 "Sem validação postal arquivada": [
  "No archived postal validation",
  "Sin validación postal archivada"
 ],
 "Oferta histórica válida": [
  "Valid past offer",
  "Oferta histórica válida"
 ],
 "Sem opção domiciliar documentada": [
  "No documented home delivery option",
  "Sin opción documentada de entrega a domicilio"
 ],
 "Falha histórica (não é ausência de oferta)": [
  "Past error (not proof of no offer)",
  "Error histórico (no implica ausencia de oferta)"
 ],
 "Sem tentativa arquivada": [
  "No archived attempt",
  "Sin intento archivado"
 ],
 "Cobertura candidata": [
  "Candidate coverage",
  "Cobertura candidata"
 ],
 "CEPs únicos": [
  "Unique postal codes",
  "Códigos postales únicos"
 ],
 "Métodos sobrepostos não são somados na amostra conjunta.": [
  "The combined sample counts overlapping methods only once.",
  "Los métodos superpuestos se cuentan una sola vez en la muestra conjunta."
 ],
 "Triagem viária": [
  "Road screening",
  "Evaluación vial"
 ],
 "Validação postal arquivada": [
  "Archived postal validation",
  "Validación postal archivada"
 ],
 "Corroboração cadastral Ipea/CNEFE 2022": [
  "Ipea/CNEFE 2022 registry check",
  "Comprobación del registro Ipea/CNEFE 2022"
 ],
 "Divergência cadastral": [
  "Registry discrepancy",
  "Discrepancia de registro"
 ],
 "Sem registro na base de referência": [
  "No matching reference record",
  "Sin registro en la base de referencia"
 ],
 "Cotações históricas": [
  "Historical quotes",
  "Cotizaciones históricas"
 ],
 "Sorocaba: 22/12/2026. Rio de Janeiro: 24/12/2026. As datas não são combinadas em uma nova rodada. A cesta é a que estava arquivada na versão 77.": [
  "Sorocaba, 22 Dec 2026. Rio de Janeiro, 24 Dec 2026. Dates are kept separate. The product set comes from version 77.",
  "Sorocaba, 22/12/2026. Río de Janeiro, 24/12/2026. No se combinan las fechas en una sola ronda. La cesta corresponde a la versión 77."
 ],
 "Superfícies históricas": [
  "Historical surfaces",
  "Superficies históricas"
 ],
 "cinco camadas conferidas": [
  "five layers checked",
  "cinco capas verificadas"
 ],
 "Superfícies da nova amostra": [
  "New sample surfaces",
  "Superficies de la nueva muestra"
 ],
 "Previsão (cinco indicadores × três recortes × três métodos)": [
  "Expected total (five indicators × three areas × three methods)",
  "Previsión (cinco indicadores × tres áreas × tres métodos)"
 ],
 "Validadas com dados novos": [
  "Validated with new data",
  "Validadas con datos nuevos"
 ],
 "Triagem concluída; validação postal e viária definitiva, coleta conjunta e novas superfícies permanecem pendentes.": [
  "Screening complete. Final postal and road validation, combined collection and new surfaces are pending.",
  "Evaluación inicial finalizada. Quedan pendientes la validación postal y vial definitiva, la recopilación conjunta y las nuevas superficies."
 ],
 "Validação e piloto · 1 km": [
  "Validation and pilot · 1 km",
  "Validación y piloto · 1 km"
 ],
 "Carregando a revisão…": [
  "Loading review…",
  "Cargando revisión…"
 ],
 "Baixar revisão completa · CSV": [
  "Download full review · CSV",
  "Descargar revisión completa · CSV"
 ],
 "Baixar amostra piloto · CSV": [
  "Download pilot sample · CSV",
  "Descargar muestra piloto · CSV"
 ],
 "Piloto de frete · 90 CEPs × 6 anúncios": [
  "Shipping pilot · 90 postal codes × 6 listings",
  "Piloto de envíos · 90 códigos postales × 6 anuncios"
 ],
 "Verificando manifesto…": [
  "Checking manifest…",
  "Verificando manifiesto…"
 ],
 "Limite autorizado (requisições/minuto)": [
  "Authorized limit (requests/minute)",
  "Límite autorizado (solicitudes/minuto)"
 ],
 "Iniciar ou retomar piloto": [
  "Start or resume pilot",
  "Iniciar o reanudar piloto"
 ],
 "Pausar": [
  "Pause",
  "Pausar"
 ],
 "Baixar resultados brutos · JSON": [
  "Download raw results · JSON",
  "Descargar resultados brutos · JSON"
 ],
 "Limite autorizado por minuto": [
  "Authorized limit per minute",
  "Límite autorizado por minuto"
 ],
 "Nenhuma cotação piloto realizada.": [
  "No pilot quotes yet.",
  "Aún no hay cotizaciones del piloto."
 ],
 "Tentativa sem confirmação. Não repita; revise o checkpoint.": [
  "Unconfirmed attempt. Do not retry. Review the checkpoint.",
  "Intento sin confirmar. No lo repita. Revise el punto de control."
 ],
 "Coleta interrompida:": [
  "Collection stopped:",
  "Recopilación interrumpida:"
 ],
 "de 540 tentativas registradas.": [
  "of 540 attempts recorded.",
  "de 540 intentos registrados."
 ],
 "Manifesto postal e viário do piloto preparado em": [
  "Postal and road manifest prepared on",
  "Manifiesto postal y vial preparado el"
 ],
 "Manifesto piloto incompleto.": [
  "Pilot manifest incomplete.",
  "Manifiesto piloto incompleto."
 ],
 "Validação postal do piloto precisa ser renovada.": [
  "Pilot postal validation must be renewed.",
  "Se debe renovar la validación postal del piloto."
 ],
 "Ausente na base complementar": [
  "Not in the supplementary database",
  "Ausente en la base complementaria"
 ],
 "Município divergente": [
  "Municipality mismatch",
  "Municipio distinto"
 ],
 "Conectado · até 100 m": [
  "Connected · up to 100 m",
  "Conectado · hasta 100 m"
 ],
 "Conectado · entre 100 e 200 m": [
  "Connected · 100 to 200 m",
  "Conectado · entre 100 y 200 m"
 ],
 "Mais de 200 m da via": [
  "Over 200 m from the road",
  "A más de 200 m de la vía"
 ],
 "Sem conectividade de ida e volta": [
  "No two-way connectivity",
  "Sin conexión de ida y vuelta"
 ],
 "Conector fora da malha terrestre": [
  "Connector outside the land network",
  "Conector fuera de la red terrestre"
 ],
 "Ponto fora da malha": [
  "Point outside the network",
  "Punto fuera de la red"
 ],
 "Sem segmento elegível": [
  "No eligible segment",
  "Sin tramo apto"
 ],
 "Cruzamento postal complementar": [
  "Supplementary postal check",
  "Cruce postal complementario"
 ],
 "Conectividade viária": [
  "Road connectivity",
  "Conectividad vial"
 ],
 "Unidade: registro amostral. OSM; conectividade topológica modelada, não comprova acesso à porta ou conversões permitidas.": [
  "Unit of analysis: sample record. Modeled OSM connectivity does not establish door access or permitted turns.",
  "Unidad de análisis: registro muestral. La conectividad modelada con OSM no garantiza el acceso a la puerta ni los giros permitidos."
 ],
 "Cruzamento concluído. A rodada integral permanece condicionada à validação atual dos CEPs e à revisão das divergências.": [
  "Cross-check complete. The full survey still requires current postal validation and a review of discrepancies.",
  "Cruce terminado. La ronda completa sigue sujeta a la validación postal actual y a la revisión de discrepancias."
 ],
 "OpenCEP (complementar)": [
  "OpenCEP (supplementary)",
  "OpenCEP (complementario)"
 ],
 "OSM (conectividade topológica)": [
  "OSM (network connectivity)",
  "OSM (conectividad topológica)"
 ],
 "Pausa solicitada. Uma tentativa já em curso poderá terminar.": [
  "Pause requested. An attempt already in progress may finish.",
  "Pausa solicitada. Un intento en curso puede finalizar."
 ],
 "A rodada avançou durante a exportação; pause e tente novamente.": [
  "The survey advanced during export. Pause and try again.",
  "La ronda avanzó durante la exportación. Pause y vuelva a intentarlo."
 ],
 "Vista aérea urbana": [
  "Aerial view of the city",
  "Vista aérea de la ciudad"
 ],
 "Observatório Digi.Urb": [
  "Digi.Urb Observatory",
  "Observatorio Digi.Urb"
 ],
 "Pesquisa sobre as relações entre comércio digital, logística e dinâmicas urbanas.": [
  "Research on the relationships between digital commerce, logistics and urban dynamics.",
  "Investigación sobre las relaciones entre el comercio digital, la logística y las dinámicas urbanas."
 ],
 "Sobre o observatório": [
  "About the observatory",
  "Acerca del observatorio"
 ],
 "URL do anúncio": [
  "Listing URL",
  "URL del anuncio"
 ],
 "Mantenha a página aberta.": [
  "Keep this page open.",
  "Mantenga la página abierta."
 ],
 "não confirmada": [
  "unconfirmed",
  "sin confirmar"
 ],
 "Carregando a metodologia e a cobertura regional…": [
  "Loading regional methods and coverage…",
  "Cargando metodología y cobertura regional…"
 ],
 "Amostra, concentração e validação": [
  "Sample, concentration and validation",
  "Muestra, concentración y validación"
 ],
 "CEPs candidatos": [
  "Candidate postal codes",
  "Códigos postales candidatos"
 ],
 "CEPs validados": [
  "Verified postal codes",
  "Códigos postales validados"
 ],
 "Não validados": [
  "Unverified",
  "Sin validar"
 ],
 "CEPs com 6 tentativas e oferta": [
  "Postal codes with 6 attempts and an offer",
  "Códigos postales con 6 intentos y oferta"
 ],
 "Repetição": [
  "Repetition",
  "Repetición"
 ],
 "Prazo, valor e antecipação": [
  "Delivery times, fees and time saved",
  "Plazos, costos y tiempo ahorrado"
 ],
 "Cartografias e acessibilidade viária": [
  "Mapping and road access",
  "Cartografía y accesibilidad vial"
 ],
 "Malha municipal 2025": [
  "2025 municipal boundaries",
  "Límites municipales de 2025"
 ],
 "Origem de mapas inválida": [
  "Invalid map source",
  "Origen de mapas no válido"
 ],
 "Estrato de distância": [
  "Distance band",
  "Franja de distancia"
 ],
 "Validação postal": [
  "Postal validation",
  "Validación postal"
 ],
 "Data de validação": [
  "Validation date",
  "Fecha de validación"
 ],
 "Conexão viária": [
  "Road connection",
  "Conexión vial"
 ],
 "Distância à via (m)": [
  "Distance to road (m)",
  "Distancia a la vía (m)"
 ],
 "Plataforma": [
  "Platform",
  "Plataforma"
 ],
 "Data da coleta": [
  "Collection date",
  "Fecha de recopilación"
 ],
 "Preço Pix (R$)": [
  "Pix price (R$)",
  "Precio con Pix (R$)"
 ],
 "Frete domiciliar (R$)": [
  "Home delivery fee (R$)",
  "Envío a domicilio (R$)"
 ],
 "Retirada (R$)": [
  "Pickup (R$)",
  "Recogida (R$)"
 ]
})
function translate(s){
 if(lang==='pt'||!s)return s
 const pick=(a,b)=>lang==='en'?a:b
 const exact=k=>Object.hasOwn(dictionary,k)?pick(...dictionary[k]):null
 const counts=s.match(/^([\d.]+) setores · ([\d.]+) moradores$/)
 if(counts)return lang==='en'?counts[1].replaceAll('.',',')+' census tracts · '+counts[2].replaceAll('.',',')+' residents':counts[1]+' sectores · '+counts[2]+' habitantes'
 const v=exact(s)
 if(v)return v
 if(s.startsWith('Rodada parcial de '))return s
  .replace('Rodada parcial de ',pick('Partial survey on ','Ronda parcial del '))
  .replace(' CEPs candidatos',pick(' candidate postal codes',' códigos postales candidatos'))
  .replace(' validados no ViaCEP',pick(' validated by ViaCEP',' validados en ViaCEP'))
  .replace(' com divergência ou falha de validação',pick(' with discrepancies or validation failures',' con discrepancias o errores de validación'))
  .replace(' com seis tentativas registradas e ',pick(' with six recorded attempts and ',' con seis intentos registrados y '))
  .replace(' com ofertas aplicáveis.',pick(' with applicable offers.',' con ofertas aplicables.'))
  .replace(' endereços tiveram CEP atualizado por correspondência inequívoca de logradouro e município no ViaCEP, sem alteração da posição ou faixa de distância.',pick(' addresses had their postal code updated using a unique street and municipality match in ViaCEP. Locations and distance bands were unchanged.',' direcciones se actualizaron por coincidencia inequívoca de calle y municipio en ViaCEP, sin cambiar la ubicación ni la franja de distancia.'))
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
 if(/^\d+ células$/.test(s))return s.replace('células',pick('cells','celdas'))
 if(s==='1 CEP distinto')return pick('1 postal code','1 código postal')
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

