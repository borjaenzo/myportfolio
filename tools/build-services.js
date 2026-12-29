// Generates the service pages (3 topics x 2 languages) and sitemap.xml.
// Edit the content below and run from the repository root: node tools/build-services.js
const fs = require('node:fs');
const path = require('node:path');

const SITE = 'https://enzoborjas.com';
const home = fs.readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
const cut = (a, b) => {
  const i = home.indexOf(a), j = home.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error('Block not found in index.html: ' + a);
  return home.slice(i, j + b.length);
};
const headAssets = cut('<link rel="icon" type="image/svg+xml"', '<!-- End Google Tag Manager -->').replace(/(href|src)="assets\//g, '$1="/assets/');
const bodyStart = cut('<!-- Google Tag Manager (noscript) -->', '    </svg>\n').trimEnd();

const ui = {
  en: {
    home: '/', other: 'es', otherName: 'Español', locale: 'en_US', skip: 'Skip to content', nav: 'Main', menu: 'Menu', homeName: 'Home',
    links: [['about', 'About'], ['services', 'Services'], ['work', 'Work'], ['experience', 'Experience'], ['skills', 'Skills'], ['contact', 'Contact']],
    offers: 'What I do', cases: 'Where I have done it', stack: 'Tools I work with', faq: 'Common questions', more: 'Other services',
    talk: "Let's talk", talkText: "Tell me what you have today and what you need to solve. You can write to me in English or Spanish.",
    theme: 'Switch between light and dark theme', cta: 'Message on LinkedIn', back: 'See my full experience',
  },
  es: {
    home: '/es/', other: 'en', otherName: 'English', locale: 'es_419', skip: 'Ir al contenido', nav: 'Principal', menu: 'Menú', homeName: 'Inicio',
    links: [['about', 'Sobre mí'], ['services', 'Servicios'], ['work', 'Proyectos'], ['experience', 'Experiencia'], ['skills', 'Habilidades'], ['contact', 'Contacto']],
    offers: 'Qué hago', cases: 'Dónde lo hice', stack: 'Herramientas con las que trabajo', faq: 'Preguntas frecuentes', more: 'Otros servicios',
    talk: 'Hablemos', talkText: 'Cuéntame qué tienes hoy y qué necesitas resolver. Puedes escribirme en español o en inglés.',
    theme: 'Cambiar entre tema claro y oscuro', cta: 'Hablemos por LinkedIn', back: 'Ver mi experiencia completa',
  },
};

const services = [
  {
    en: {
      slug: 'business-intelligence-consulting/', name: 'Business intelligence consulting',
      title: 'Business Intelligence & Power BI Consulting | Enzo Borjas',
      desc: 'Business intelligence consulting with Power BI and Microsoft Fabric: data models, DAX, slow reports and dashboards built around the decisions your team makes.',
      lead: 'I build and fix Power BI, from the data model to the last chart, so your team opens the report, trusts the number and decides.',
      offers: [
        ['Fix slow reports', 'I find out if the time goes into the source, the model or the DAX, and I correct it there.'],
        ['Design the data model', 'Star schemas, clear relationships and measures with one agreed definition, so two reports never show different totals.'],
        ['Build dashboards for decisions', 'I start from the questions each person needs to answer, prototype with real data and then build it in Power BI.'],
        ['Control who sees what', 'Row-level security, permissions and data documentation, in Power BI and in Microsoft Fabric.'],
      ],
      cases: [
        ['Insurer, Paraguay', 'From 104 hours to under 5 minutes', 'I redesigned the data model and the SQL queries behind a load of 500,000 rows. I also corrected the DAX in the management dashboard and automated its refresh.'],
        ['Vehicle importer, Paraguay', 'The whole market in one dashboard', 'I combined import and vehicle registration data to show management its market share, its estimated stock and which models it competes with.'],
        ['Colombia\'s largest family benefit fund by members', 'Call quality, page by page', 'A seven-page Power BI report on call evaluations, with drill-through from any chart to the individual calls and a comparison between AI and human reviews.'],
        ['The company behind Paraguay\'s largest private investment', 'Costs, planted areas and productivity', 'Dashboards in Power BI and SAP Analytics Cloud, on a platform built with Azure and Databricks.'],
      ],
      stack: [['BI', 'Power BI, DAX, Power Query, Deneb, SAP Analytics Cloud'], ['Models', 'Star schema, Direct Lake, Import, TMDL, PBIP'], ['Sources', 'SQL Server, SAP HANA, Databricks, Excel, web data'], ['Governance', 'Row-level security, OneLake catalog, OneLake security']],
      faq: [
        ['Do I need Microsoft Fabric to improve my Power BI?', 'No. Many problems are solved in the model, the DAX or the source query. Fabric makes sense when you need to store, transform and govern data for several reports or teams.'],
        ['Can you work on the reports we already have?', 'Yes. I review the model, the measures and the refresh first. That shows whether a correction is enough or the model should be rebuilt.'],
      ],
    },
    es: {
      slug: 'consultoria-business-intelligence/', name: 'Consultoría en Business Intelligence',
      title: 'Consultoría en Business Intelligence y Power BI | Enzo Borjas',
      desc: 'Consultoría en Business Intelligence con Power BI y Microsoft Fabric: modelos de datos, DAX, reportes lentos y dashboards pensados para decidir. Paraguay y remoto.',
      lead: 'Construyo y corrijo Power BI, desde el modelo de datos hasta el último gráfico, para que tu equipo abra el reporte, confíe en el número y decida.',
      offers: [
        ['Corregir reportes lentos', 'Averiguo si el tiempo se va en el origen, en el modelo o en el DAX, y lo corrijo ahí.'],
        ['Diseñar el modelo de datos', 'Modelos en estrella, relaciones claras y medidas con una sola definición acordada, para que dos reportes no muestren totales distintos.'],
        ['Crear dashboards para decidir', 'Parto de las preguntas que cada persona necesita responder, armo un prototipo con datos reales y después lo construyo en Power BI.'],
        ['Controlar quién ve qué', 'Seguridad por filas, permisos y documentación de los datos, en Power BI y en Microsoft Fabric.'],
      ],
      cases: [
        ['Aseguradora, Paraguay', 'De 104 horas a menos de 5 minutos', 'Rediseñé el modelo de datos y las consultas SQL de una carga de 500.000 filas. También corregí el DAX del dashboard gerencial y automaticé su actualización.'],
        ['Importador de vehículos, Paraguay', 'Todo el mercado en un tablero', 'Combiné datos de importaciones y matriculaciones para que la dirección vea su participación de mercado, su stock estimado y con qué modelos compite.'],
        ['La caja de compensación con más afiliados de Colombia', 'La calidad de las llamadas, página por página', 'Un informe de Power BI de siete páginas sobre la evaluación de llamadas, que permite ir de cualquier gráfico a cada llamada y comparar la revisión de la IA con la humana.'],
        ['La empresa detrás de la mayor inversión privada de Paraguay', 'Costos, superficie plantada y productividad', 'Dashboards en Power BI y SAP Analytics Cloud, sobre una plataforma creada con Azure y Databricks.'],
      ],
      stack: [['BI', 'Power BI, DAX, Power Query, Deneb, SAP Analytics Cloud'], ['Modelos', 'Modelo en estrella, Direct Lake, Import, TMDL, PBIP'], ['Orígenes', 'SQL Server, SAP HANA, Databricks, Excel, datos web'], ['Gobierno', 'Seguridad por filas, OneLake catalog, OneLake security']],
      faq: [
        ['¿Necesito Microsoft Fabric para mejorar mi Power BI?', 'No. Muchos problemas se resuelven en el modelo, en el DAX o en la consulta de origen. Fabric conviene cuando hay que guardar, transformar y gobernar datos para varios reportes o equipos.'],
        ['¿Puedes trabajar sobre los reportes que ya tenemos?', 'Sí. Primero reviso el modelo, las medidas y la actualización. Con eso se ve si alcanza con corregir o si conviene rehacer el modelo.'],
      ],
    },
  },
  {
    en: {
      slug: 'data-engineering-consulting/', name: 'Data engineering consulting',
      title: 'Data Engineering Consulting, Fabric & Azure | Enzo Borjas',
      desc: 'Data engineering consulting on Microsoft Fabric, Azure and Databricks: pipelines, lakehouses, Synapse to Fabric migrations, CI/CD and Terraform.',
      lead: 'I build the part nobody sees in a report: pipelines, lakehouses and deployments that deliver the data on time and can be maintained afterwards.',
      offers: [
        ['Build your data platform', 'Lakehouses with a Medallion architecture in Microsoft Fabric or Databricks, with quality checks between layers.'],
        ['Migrate from Synapse to Fabric', 'I review each pipeline, rebuild it with Fabric components and compare the results before the switch.'],
        ['Automate deployments', 'CI/CD in Azure DevOps across Dev, QA and Prod, with secrets in Key Vault and tests after each release.'],
        ['Define infrastructure as code', 'Azure resources in Terraform, with managed identities, private endpoints and permissions reviewed in each change.'],
      ],
      cases: [
        ['Chile\'s no. 1 salmon producer', '32 pipelines from Synapse to Fabric', 'I preserved the business logic, validated the results with data quality checks and documented the migration. Operations continued throughout.'],
        ['Multi-client platform', 'One repository, many isolated clients', 'I co-designed the CI/CD that deploys Fabric to clients that each have their own Azure subscription, using the official APIs and smoke tests.'],
        ['The company behind Paraguay\'s largest private investment', '80% less processing time', 'I designed a platform with Azure and Databricks, and end-to-end pipelines for forestry and operational analytics.'],
        ['Colombia\'s largest independent oil producer, proof of concept', 'Sensor data to Teams alerts', 'A Medallion architecture in Fabric with simulated sensors, anomaly detection, Direct Lake dashboards and Fabric Activator alerts.'],
      ],
      stack: [['Platform', 'Microsoft Fabric, Azure, Databricks, Synapse Analytics, Data Factory'], ['Processing', 'Python, PySpark, SQL, Delta Lake, Lakehouse'], ['Delivery', 'Azure DevOps (YAML), Git, Terraform, Key Vault, Azure Functions'], ['Sources', 'SQL Server, SAP HANA, APIs, files']],
      faq: [
        ['Can we migrate to Fabric without stopping operations?', 'Yes, when both versions run in parallel for a while. The new pipeline replaces the old one only after their results match.'],
        ['Fabric or Databricks?', 'It depends on what you already have. If your company works with Power BI and Microsoft 365, Fabric reduces the number of pieces. If you already have Databricks working well, Fabric can read its tables without copying them.'],
      ],
    },
    es: {
      slug: 'consultoria-ingenieria-de-datos/', name: 'Consultoría en ingeniería de datos',
      title: 'Consultoría en Ingeniería de Datos, Fabric y Azure | Enzo Borjas',
      desc: 'Consultoría en ingeniería de datos con Microsoft Fabric, Azure y Databricks: pipelines, lakehouses, migración de Synapse a Fabric, CI/CD y Terraform.',
      lead: 'Construyo la parte que nadie ve en un reporte: pipelines, lakehouses y despliegues que entregan los datos a tiempo y que después se pueden mantener.',
      offers: [
        ['Construir tu plataforma de datos', 'Lakehouses con arquitectura Medallion en Microsoft Fabric o Databricks, con controles de calidad entre capas.'],
        ['Migrar de Synapse a Fabric', 'Reviso cada pipeline, lo reconstruyo con componentes de Fabric y comparo los resultados antes del cambio.'],
        ['Automatizar los despliegues', 'CI/CD en Azure DevOps entre Dev, QA y Prod, con los secretos en Key Vault y pruebas después de cada despliegue.'],
        ['Definir la infraestructura como código', 'Recursos de Azure en Terraform, con identidades administradas, endpoints privados y permisos revisados en cada cambio.'],
      ],
      cases: [
        ['El productor de salmón n.º 1 de Chile', '32 pipelines de Synapse a Fabric', 'Conservé la lógica de negocio, validé los resultados con controles de calidad de datos y documenté la migración. La operación continuó todo el tiempo.'],
        ['Plataforma multicliente', 'Un repositorio, muchos clientes aislados', 'Codiseñé el CI/CD que despliega Fabric a clientes con su propia suscripción de Azure cada uno, con las APIs oficiales y smoke tests.'],
        ['La empresa detrás de la mayor inversión privada de Paraguay', '80% menos tiempo de procesamiento', 'Diseñé una plataforma con Azure y Databricks, y pipelines de punta a punta para analítica forestal y operativa.'],
        ['El mayor productor independiente de petróleo de Colombia, prueba de concepto', 'De los sensores a la alerta en Teams', 'Arquitectura Medallion en Fabric con sensores simulados, detección de anomalías, dashboards en Direct Lake y alertas de Fabric Activator.'],
      ],
      stack: [['Plataforma', 'Microsoft Fabric, Azure, Databricks, Synapse Analytics, Data Factory'], ['Procesamiento', 'Python, PySpark, SQL, Delta Lake, Lakehouse'], ['Despliegue', 'Azure DevOps (YAML), Git, Terraform, Key Vault, Azure Functions'], ['Orígenes', 'SQL Server, SAP HANA, APIs, archivos']],
      faq: [
        ['¿Se puede migrar a Fabric sin frenar la operación?', 'Sí, si las dos versiones funcionan en paralelo durante un tiempo. El pipeline nuevo reemplaza al anterior solo cuando los resultados coinciden.'],
        ['¿Fabric o Databricks?', 'Depende de lo que ya tengas. Si tu empresa trabaja con Power BI y Microsoft 365, Fabric reduce la cantidad de piezas. Si ya tienes Databricks funcionando bien, Fabric puede leer sus tablas sin copiarlas.'],
      ],
    },
  },
  {
    en: {
      slug: 'ai-engineer-azure-ai-foundry/', name: 'AI engineering with Azure AI Foundry',
      title: 'AI Engineer: Agents with Azure AI Foundry | Enzo Borjas',
      desc: 'AI Engineer working with Azure AI Foundry, Azure OpenAI, AI Search and MCP. Agents connected to your data, with permissions, evidence and checks on each answer.',
      lead: 'I connect AI agents to company data, with permissions, evidence for each answer and checks that do not depend on the model itself.',
      offers: [
        ['Agents that query your data', 'Your team asks in plain language and the agent answers from your lakehouse, your semantic model or your documents.'],
        ['Audio and documents into data', 'Azure AI Speech and Azure OpenAI turn calls and files into structured fields, each with the quote that supports it.'],
        ['Check what the AI says', 'Rules in code, cross-checks against your systems and comparison with human reviews, to know when an answer can be used.'],
        ['Azure AI Foundry ready for the company', 'Foundry projects, AI Search indexes, identities, private networks and permissions, defined in Terraform.'],
      ],
      cases: [
        ['Colombia\'s largest family benefit fund by members', 'Calls evaluated with AI and checked with rules', 'I rebuilt the agent on Azure AI Foundry. It transcribes calls with AI Speech and evaluates 12 criteria with Azure OpenAI. I also built the review console and the validation rules, cross-checked the data against SAP HANA and created the Power BI report.'],
        ['Infrastructure finance institution, Colombia', 'The base for a project management agent', 'I wrote the Terraform for the agent\'s environments: Azure AI Foundry project, AI Search index, Azure Functions, managed identities and private endpoints.'],
        ['Colombia\'s largest independent oil producer, proof of concept', 'Operators asking about their equipment', 'An AI agent connected to the Fabric lakehouse, so any operator could ask about the state of the equipment. It used simulated sensors.'],
        ['My own tooling', 'Agents that build Power BI', 'Through MCP, my agents create DAX measures, review relationships, document semantic models and generate report backgrounds in SVG.'],
      ],
      stack: [['Azure AI', 'Azure AI Foundry, Azure OpenAI, AI Search, AI Speech, Document Intelligence'], ['Agents', 'MCP (Model Context Protocol), Claude Code, OpenCode, custom tools and wrappers'], ['Quality', 'Rules in code, evidence quotes, comparison with human reviews'], ['Infrastructure', 'Terraform, Azure Functions, Managed Identity, Private Endpoints, Key Vault']],
      faq: [
        ['How do you stop an agent from making things up?', 'It cannot be reduced to zero, so it has to be controlled. The agent answers only from authorized sources, shows where each fact came from and passes through rules in code before anyone uses the result.'],
        ['Does our data have to leave our Azure?', 'Not necessarily. Azure AI Foundry can be deployed in your own subscription, with private endpoints and permissions per identity. The region and the model are chosen according to your data policy.'],
      ],
    },
    es: {
      slug: 'ai-engineer-azure-ai-foundry/', name: 'AI Engineer con Azure AI Foundry',
      title: 'AI Engineer: agentes con Azure AI Foundry | Enzo Borjas',
      desc: 'AI Engineer con Azure AI Foundry, Azure OpenAI, AI Search y MCP. Agentes de inteligencia artificial conectados a tus datos, con permisos, evidencia y controles.',
      lead: 'Conecto agentes de inteligencia artificial a los datos de la empresa, con permisos, evidencia en cada respuesta y controles que no dependen del propio modelo.',
      offers: [
        ['Agentes que consultan tus datos', 'Tu equipo pregunta en lenguaje natural y el agente responde desde tu lakehouse, tu modelo semántico o tus documentos.'],
        ['Audios y documentos convertidos en datos', 'Azure AI Speech y Azure OpenAI pasan llamadas y archivos a campos estructurados, cada uno con la cita que lo respalda.'],
        ['Verificar lo que dice la IA', 'Reglas en código, cruces con tus sistemas y comparación con revisiones humanas, para saber cuándo se puede usar una respuesta.'],
        ['Azure AI Foundry listo para la empresa', 'Proyectos de Foundry, índices de AI Search, identidades, redes privadas y permisos, definidos en Terraform.'],
      ],
      cases: [
        ['La caja de compensación con más afiliados de Colombia', 'Llamadas evaluadas con IA y verificadas con reglas', 'Reconstruí el agente en Azure AI Foundry. Transcribe las llamadas con AI Speech y evalúa 12 criterios con Azure OpenAI. También construí la consola de revisión y las reglas de validación, crucé los datos con SAP HANA y creé el informe en Power BI.'],
        ['Entidad financiera de infraestructura, Colombia', 'La base de un agente de gestión de proyectos', 'Escribí el Terraform de los ambientes del agente: proyecto de Azure AI Foundry, índice de AI Search, Azure Functions, identidades administradas y endpoints privados.'],
        ['El mayor productor independiente de petróleo de Colombia, prueba de concepto', 'Operadores que consultan sobre sus equipos', 'Un agente de IA conectado al lakehouse de Fabric, para que cualquier operador preguntara por el estado de los equipos. Usó sensores simulados.'],
        ['Herramientas propias', 'Agentes que construyen Power BI', 'Mediante MCP, mis agentes crean medidas DAX, revisan relaciones, documentan modelos semánticos y generan fondos de reportes en SVG.'],
      ],
      stack: [['IA en Azure', 'Azure AI Foundry, Azure OpenAI, AI Search, AI Speech, Document Intelligence'], ['Agentes', 'MCP (Model Context Protocol), Claude Code, OpenCode, herramientas y wrappers propios'], ['Calidad', 'Reglas en código, citas de evidencia, comparación con revisiones humanas'], ['Infraestructura', 'Terraform, Azure Functions, Managed Identity, Private Endpoints, Key Vault']],
      faq: [
        ['¿Cómo se evita que un agente invente?', 'No se puede llevar a cero, así que hay que controlarlo. El agente responde solo desde fuentes autorizadas, muestra de dónde salió cada dato y pasa por reglas en código antes de que alguien use el resultado.'],
        ['¿Nuestros datos tienen que salir de nuestro Azure?', 'No necesariamente. Azure AI Foundry se puede desplegar en tu propia suscripción, con endpoints privados y permisos por identidad. La región y el modelo se eligen según tu política de datos.'],
      ],
    },
  },
];

const url = (l, s) => ui[l].home + s[l].slug;
const alternates = (en, es, tag = 'link', end = '>') => [['en', en], ['es', es], ['x-default', en]]
  .map(([l, p]) => `    <${tag} rel="alternate" hreflang="${l}" href="${SITE}${p}"${end}`).join('\n');
const esc = s => s.replace(/&(?!\w+;)/g, '&amp;');
const cards = (list, fn) => list.map(fn).join('\n');

function page(l, s) {
  const t = ui[l], c = s[l], u = url(l, s);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: c.name, description: c.desc, url: SITE + u, serviceType: c.name, provider: { '@type': 'Person', '@id': SITE + '/#enzo', name: 'Enzo Borjas', url: SITE + '/' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.homeName, item: SITE + t.home },
        { '@type': 'ListItem', position: 2, name: c.name, item: SITE + u }] },
    ],
  };
  return `<!DOCTYPE html>
<!-- Generated by tools/build-services.js. Edit the content there. -->
<html lang="${l}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(c.title)}</title>
    <meta name="description" content="${esc(c.desc)}">
    <meta name="author" content="Enzo Borjas">
    <link rel="canonical" href="${SITE}${u}">
${alternates(url('en', s), url('es', s))}

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Enzo Borjas">
    <meta property="og:locale" content="${t.locale}">
    <meta property="og:title" content="${esc(c.title)}">
    <meta property="og:description" content="${esc(c.desc)}">
    <meta property="og:url" content="${SITE}${u}">
    <meta property="og:image" content="${SITE}/assets/imgs/og-image.png">
    <meta name="twitter:card" content="summary_large_image">

    ${headAssets}

    <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
    </script>
</head>
<body id="home">
    ${bodyStart}

    <a class="skip-link" href="#main">${t.skip}</a>

    <nav class="navbar" aria-label="${t.nav}">
        <div class="container navbar-inner">
            <a class="brand" href="${t.home}">Enzo Borjas <span>Data &amp; AI Engineer</span></a>
            <a class="lang" href="${url(t.other, s)}" hreflang="${t.other}" lang="${t.other}">${t.otherName}</a>
            <button class="nav-toggle" type="button" aria-controls="nav-links" aria-expanded="false" aria-label="${t.menu}"><svg><use href="#i-menu"/></svg></button>
            <ul class="nav-links" id="nav-links">
${cards(t.links, ([id, n]) => `                <li><a href="${id === 'contact' ? '' : t.home}#${id}"${id === 'contact' ? ' class="nav-cta"' : ''}>${n}</a></li>`)}
            </ul>
        </div>
    </nav>

    <header class="hero hero-page">
        <div class="hero-content">
            <p class="hero-hello">Enzo Borjas</p>
            <h1>${esc(c.name)}</h1>
            <p class="hero-value">${c.lead}</p>
            <div class="actions">
                <a href="https://www.linkedin.com/in/enzoborjas" target="_blank" rel="noopener" class="btn btn-primary"><svg><use href="#i-linkedin"/></svg>${t.cta}</a>
                <a href="${t.home}#experience" class="btn btn-ghost">${t.back}</a>
            </div>
        </div>
    </header>

    <main id="main">
        <section class="section">
            <div class="container">
                <h2>${t.offers}</h2>
                <div class="grid-2">
${cards(c.offers, ([h, p]) => `                    <article class="card">
                        <h3>${h}</h3>
                        <p>${p}</p>
                    </article>`)}
                </div>
            </div>
        </section>

        <section class="section section-alt">
            <div class="container">
                <h2>${t.cases}</h2>
                <div class="grid-2">
${cards(c.cases, ([k, h, p]) => `                    <article class="card">
                        <p class="client">${k}</p>
                        <h3>${h}</h3>
                        <p>${p}</p>
                    </article>`)}
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <h2>${t.stack}</h2>
                <dl class="card skills">
${cards(c.stack, ([a, b]) => `                    <div><dt>${a}</dt><dd>${b}</dd></div>`)}
                </dl>

                <h2 class="next-title">${t.faq}</h2>
                <div class="grid-2">
${cards(c.faq, ([q, a]) => `                    <div class="card">
                        <h3>${q}</h3>
                        <p>${a}</p>
                    </div>`)}
                </div>
            </div>
        </section>

        <section class="section section-alt" id="contact">
            <div class="container">
                <h2>${t.talk}</h2>
                <div class="card contact">
                    <p>${t.talkText}</p>
                    <div class="actions">
                        <a class="btn btn-primary" target="_blank" rel="noopener" href="https://www.linkedin.com/in/enzoborjas"><svg><use href="#i-linkedin"/></svg>LinkedIn</a>
                        <a class="btn btn-outline" href="mailto:bi.enzoborjas@gmail.com"><svg><use href="#i-mail"/></svg>Email</a>
                    </div>
                </div>

                <h3 class="subhead">${t.more}</h3>
                <ul class="more">
${cards(services.filter(x => x !== s), x => `                    <li><a href="${url(l, x)}">${x[l].name}</a></li>`)}
                </ul>
            </div>
        </section>
    </main>

    <footer class="footer">
        <p>&copy; 2026 <a href="${t.home}">Enzo Borjas</a></p>
    </footer>

    <button class="theme-toggle" type="button" aria-label="${t.theme}"><svg><use href="#i-theme"/></svg></button>

    <script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

for (const s of services) for (const l of ['en', 'es']) {
  const dir = path.join('.', url(l, s));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(l, s));
}

const pairs = [['/', '/es/'], ...services.map(s => [url('en', s), url('es', s)])];
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.flatMap(([en, es]) => [en, es].map(p => `  <url>\n    <loc>${SITE}${p}</loc>\n${alternates(en, es, 'xhtml:link', '/>')}\n  </url>`)).join('\n')}
</urlset>
`);
console.log(pairs.flat().join('\n'));
