'use strict'
const digiTeam = [
 ['Coordenador', [
  ['Antonio Bernardes','UFSCar','6785212671844982',
   'Docente da graduação e da pós-graduação em Geografia da UFSCar, com doutorado e pós-doutorado em Geografia pela Unesp de Presidente Prudente. Pesquisa relações virtuais, plataformas digitais e culturas periféricas, com atuação em epistemologia e métodos qualitativos.']
 ]],
 ['Pesquisadores internos associados', [
  ['Carlos Henrique Costa da Silva','UFSCar','5444248390841543',
   'Professor titular da UFSCar em Sorocaba e pesquisador da Rede de Pesquisadores sobre Cidades Médias (ReCiMe). Doutor em Geografia pela Unesp de Rio Claro, estuda comércio, consumo, turismo e planejamento urbano.'],
  ['Ismail Barra Nova de Melo','UFSCar','3576937472687059',
   'Professor titular da UFSCar, com doutorado e pós-doutorado em Geografia pela Unesp. Pesquisa cartografia escolar, formação de professores e conflitos socioambientais ligados aos resíduos sólidos e ao uso da terra.'],
  ['Camila Almeida Belarmino','UFSCar','2206299033438539',
   'Docente da UFSCar, graduada e mestre em História e doutora pela USP. Investiga as relações entre história, arquitetura e urbanismo, além de formação profissional, gênero e relações étnico-raciais.']
 ]],
 ['Pesquisadores externos associados', [
  ['Maria Encarnação Beltrão Sposito','UNESP','4150193798058154',
   'Foi professora titular da Unesp em Presidente Prudente. Estuda a produção do espaço urbano, as cidades médias e as relações entre centralidade, segregação e fragmentação socioespacial.'],
  ['William Ribeiro da Silva','UFRJ','5601953449438942',
   'Professor titular de Geografia da UFRJ e doutor em Geografia pela Unesp. Pesquisa a produção do espaço urbano, a atuação dos agentes econômicos e as transformações das relações entre cidades e regiões.'],
  ['Eliane Melara','UFF','1056798935408638',
   'Professora da Universidade Federal Fluminense em Angra dos Reis e doutora em Geografia pela UFRJ. Estuda segregação e fragmentação socioespacial, centralidade e insegurança urbana. Coordena o Grupo de Estudos sobre Reestruturação Urbana e Segregação Socioespacial da UFF.'],
  ['Heloísa Mariz Ferreira','UFRJ','1273591579475975',
   'Doutora em Geografia pela Unesp de Presidente Prudente, com pesquisa de pós-doutorado na UFRJ. Integra a ReCiMe e estuda as práticas espaciais de consumo, os centros e subcentros urbanos e a reestruturação das cidades médias.'],
  ['Carlos Alexandre de Bortolo','Unimontes','8850551708095544',
   'Doutor em Geografia pela Universidade Estadual de Maringá, atua na pós-graduação em Geografia da Unimontes. Estuda a produção do espaço urbano e as transformações das cidades do norte de Minas Gerais.'],
  ['Virgínia Célia Cavalcante de Holanda','UVA','9956987624407961',
   'Professora titular da Universidade Estadual Vale do Acaraú e doutora em Geografia Humana pela USP. Investiga a reestruturação industrial das cidades médias do Nordeste e o papel das universidades no desenvolvimento urbano e regional.'],
  ['Cláudio Smalley Soares Pereira','UECE','3198754128199522',
   'Doutor em Geografia pela Unesp, integra o Programa de Pós-Graduação em Geografia da Universidade Estadual do Ceará. Pesquisa os espaços de consumo e a fragmentação socioespacial em cidades médias brasileiras.'],
  ['Igor Catalão','UFFS','5492565896580774',
   'Professor da Universidade Federal da Fronteira Sul, com doutorado em Geografia pela Unesp e pela Universidade de Avignon. Estuda a forma urbana, os imaginários sobre a cidade e a fragmentação socioespacial em cidades médias.'],
  ['Cleverson Alexsander Reolon','UEM','9235608017420636',
   'Doutor em Geografia pela Unesp, estuda a distribuição espacial do comércio e dos serviços e suas relações com a reestruturação urbana. Trabalha com análise espacial e representação cartográfica de dados econômicos.']
 ]],
 ['Apoio técnico', [
  ['Paulo Lopes Rodrigues','UFSCar','3446647050025097',
   'Técnico de laboratório de Geografia no Departamento de Geografia, Turismo e Humanidades da UFSCar, no campus de Sorocaba.'],
  ['Renato Stefani Silveira','UFSCar','7111725133183584',
   'Geógrafo formado pela Unesp e técnico de laboratório da UFSCar. Tem experiência em geotecnologias e sensoriamento remoto e interesse em geoprocessamento, climatologia e meio ambiente.']
 ]]
]
function teamProfiles(){
 return `
  ${digiTeam.map(([role,members])=>`<section class="teamSection">
  ${members.map(([name,org,id,bio])=>`<article>
   <div><span class="initials" aria-hidden="true">${name.split(' ')[0][0]+name.split(' ').at(-1)[0]}${id?`<img class="portrait" src="https://busca-cv-lattes-api.cnpq.br/busca-textual-api/v1/foto-perfil/${id}" alt="" referrerpolicy="no-referrer" decoding="async">`:''}</span><span class="roleTitle">${role}</span><h3>${name}</h3><p class="affiliation">${org}</p>
   ${id ? `<a href="https://lattes.cnpq.br/${id}" target="_blank" rel="noopener noreferrer" aria-label="Currículo Lattes de ${name}">Currículo Lattes</a>`
   : `<a href="https://www.dgth.ufscar.br/pt-br/equipe/tecnicos-administrativos" target="_blank" rel="noopener noreferrer">Equipe da UFSCar</a>`}</div>
   <details><summary>Ver perfil</summary><p>${bio}</p></details>
  </article>`).join('')}</section>`).join('')}
  <p class="teamSource"><span>Fotos disponíveis na Plataforma Lattes do CNPq.</span> <span>Perfis elaborados com base em currículos Lattes, súmulas curriculares e informações institucionais da UFSCar.</span></p>`
}
function researchGroups(){
 return `<svg class="networkArt" aria-hidden="true" viewBox="0 0 620 510" preserveAspectRatio="none">
 <path d="M28 264L124 123 280 210 454 92 564 251 371 355 183 418 28 264 280 210 371 355 454 92M124 123L183 418 280 210 564 251" stroke="white" stroke-width="1.1" opacity=".8" fill="none"/>
 <g fill="#fa5400" stroke="white" stroke-width=".8">${[[28,264],[124,123],[280,210],[454,92],[564,251],[371,355],[183,418]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.7"/>`).join('')}</g></svg><section class="teamSection">
  <h2><img class="recimeLogo" src="intro/recime.png" width="544" height="304" alt="ReCiMe"></h2>
  <article>
   <div><h3>Rede de Pesquisadores sobre Cidades Médias</h3>
    <a class="networkLink" href="https://recime.com.br/" target="_blank" rel="noopener noreferrer">Conheça a ReCiMe ↗</a></div>
   <p>A ReCiMe reúne pesquisadores de diferentes países que estudam como se produz e se organiza o espaço das cidades médias. Entre os temas investigados estão as transformações do comércio e do consumo, a formação de novas centralidades e as relações entre cidades nas redes urbanas.</p>
  </article>
 </section>`
}
function teamPage(){
 const groups=location.hash==='#equipe/grupos'
 $('view').innerHTML=`<div class="teamPage ${groups?'groupView':'profiles'}">
  <div role="navigation" aria-label="Quem somos" class="teamTabs">
   <a href="#equipe" ${groups?'':'aria-current="page"'}>Equipe</a>
   <a href="#equipe/grupos" ${groups?'aria-current="page"':''}>Grupos de pesquisa</a>
  </div>
  ${groups?researchGroups():`<div class="people">${teamProfiles()}</div>`}
 </div>`
 for(const photo of $('view').querySelectorAll('.portrait')){
  const show=()=>{if(photo.naturalWidth>24&&photo.naturalHeight>24)photo.classList.add('loaded')}
  if(photo.complete)show()
  else photo.addEventListener('load',show,{once:true})
 }
}
