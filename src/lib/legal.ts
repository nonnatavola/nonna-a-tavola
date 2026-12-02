// Textos del aviso legal y la política de privacidad (ES / EN / IT).
// Los datos del titular se rellenan en el editor: Ajustes → «Titular de la web», «NIF», «Domicilio».
import type { Lang } from './i18n';

export type Owner = { name: string; id: string; address: string; email: string; site: string };
type Section = { h: string; p: string[] };
type Doc = { title: string; updated: string; sections: (o: Owner) => Section[] };

const ownerLines = (o: Owner, l: { name: string; id: string; address: string; email: string }) =>
  [o.name && `${l.name}: ${o.name}`, o.id && `${l.id}: ${o.id}`, o.address && `${l.address}: ${o.address}`, `${l.email}: <a href="mailto:${o.email}">${o.email}</a>`]
    .filter(Boolean)
    .join('<br>');

export const LEGAL: Record<'aviso' | 'privacidad', Record<Lang, Doc>> = {
  aviso: {
    es: {
      title: 'Aviso legal',
      updated: 'Última actualización: diciembre de 2026',
      sections: (o) => [
        { h: 'Titular de la web', p: [`En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del titular de ${o.site}:`, ownerLines(o, { name: 'Titular', id: 'NIF', address: 'Domicilio', email: 'Correo electrónico' })] },
        { h: 'Objeto', p: ['Nonna a Tavola es una guía personal de restaurantes, cafeterías, alojamientos y planes, con información sobre opciones sin gluten. Las recomendaciones reflejan la experiencia y la opinión de su autora.'] },
        { h: 'Información sobre opciones sin gluten', p: ['La información sobre opciones sin gluten y aptitud para personas celíacas es orientativa. Se basa en la experiencia de la autora y en fuentes públicas en el momento de la visita, y puede cambiar sin aviso (cartas, proveedores, personal o protocolos de cocina).', 'Antes de pedir, confirma siempre con el establecimiento sus opciones y su protocolo frente a la contaminación cruzada. Nonna a Tavola no se hace responsable de las reacciones o daños derivados del consumo en los establecimientos recomendados.'] },
        { h: 'Exactitud de la información', p: ['Se intenta mantener la información al día, pero horarios, precios, direcciones o la propia existencia de los sitios pueden cambiar. Comprueba los datos con el establecimiento antes de ir.'] },
        { h: 'Propiedad intelectual', p: ['Los textos y fotografías de esta web pertenecen a Nonna a Tavola, salvo que se indique lo contrario. No se permite su reproducción, distribución o uso comercial sin autorización previa por escrito. Puedes compartir enlaces a cualquier página.', 'Los nombres y marcas de los establecimientos pertenecen a sus respectivos titulares.'] },
        { h: 'Enlaces a otras webs', p: ['Esta web enlaza a sitios de terceros (Google Maps, Instagram, webs de los establecimientos). Nonna a Tavola no controla ni se responsabiliza de sus contenidos ni de sus políticas de privacidad.'] },
        { h: 'Legislación aplicable', p: ['Este aviso legal se rige por la legislación española.'] },
      ],
    },
    en: {
      title: 'Legal notice',
      updated: 'Last updated: December 2026',
      sections: (o) => [
        { h: 'Website owner', p: [`In accordance with Spanish Law 34/2002 on information society services and e-commerce (LSSI-CE), these are the details of the owner of ${o.site}:`, ownerLines(o, { name: 'Owner', id: 'Tax ID (NIF)', address: 'Address', email: 'Email' })] },
        { h: 'Purpose', p: ['Nonna a Tavola is a personal guide to restaurants, cafés, places to stay and things to do, with information about gluten-free options. The recommendations reflect the author’s own experience and opinion.'] },
        { h: 'Gluten-free information', p: ['Information about gluten-free options and suitability for people with coeliac disease is for guidance only. It is based on the author’s experience and on public sources at the time of the visit, and may change without notice (menus, suppliers, staff or kitchen protocols).', 'Before ordering, always check with the venue about their options and how they prevent cross-contamination. Nonna a Tavola accepts no liability for reactions or harm resulting from eating at the recommended venues.'] },
        { h: 'Accuracy of information', p: ['We try to keep information up to date, but opening hours, prices, addresses or whether a place is still open may change. Please check with the venue before going.'] },
        { h: 'Intellectual property', p: ['The texts and photographs on this website belong to Nonna a Tavola unless stated otherwise. They may not be reproduced, distributed or used commercially without prior written permission. You are welcome to share links to any page.', 'Venue names and trademarks belong to their respective owners.'] },
        { h: 'Links to other websites', p: ['This website links to third-party sites (Google Maps, Instagram, venues’ websites). Nonna a Tavola does not control and is not responsible for their content or privacy policies.'] },
        { h: 'Governing law', p: ['This legal notice is governed by Spanish law.'] },
      ],
    },
    it: {
      title: 'Note legali',
      updated: 'Ultimo aggiornamento: dicembre 2026',
      sections: (o) => [
        { h: 'Titolare del sito', p: [`In conformità con la legge spagnola 34/2002 sui servizi della società dell’informazione e il commercio elettronico (LSSI-CE), questi sono i dati del titolare di ${o.site}:`, ownerLines(o, { name: 'Titolare', id: 'Codice fiscale (NIF)', address: 'Indirizzo', email: 'Email' })] },
        { h: 'Finalità', p: ['Nonna a Tavola è una guida personale a ristoranti, caffè, alloggi e cose da fare, con informazioni sulle opzioni senza glutine. I consigli riflettono l’esperienza e l’opinione dell’autrice.'] },
        { h: 'Informazioni sul senza glutine', p: ['Le informazioni sulle opzioni senza glutine e sull’idoneità per persone celiache sono indicative. Si basano sull’esperienza dell’autrice e su fonti pubbliche al momento della visita e possono cambiare senza preavviso (menù, fornitori, personale o procedure di cucina).', 'Prima di ordinare, verifica sempre con il locale le opzioni disponibili e come evitano la contaminazione crociata. Nonna a Tavola non è responsabile di reazioni o danni derivanti dal consumo nei locali consigliati.'] },
        { h: 'Accuratezza delle informazioni', p: ['Cerchiamo di mantenere le informazioni aggiornate, ma orari, prezzi, indirizzi o l’apertura stessa dei locali possono cambiare. Verifica con il locale prima di andare.'] },
        { h: 'Proprietà intellettuale', p: ['I testi e le fotografie di questo sito appartengono a Nonna a Tavola, salvo diversa indicazione. Non ne è consentita la riproduzione, la distribuzione o l’uso commerciale senza autorizzazione scritta. Puoi condividere i link a qualsiasi pagina.', 'I nomi e i marchi dei locali appartengono ai rispettivi titolari.'] },
        { h: 'Link ad altri siti', p: ['Questo sito contiene link a siti di terzi (Google Maps, Instagram, siti dei locali). Nonna a Tavola non controlla e non è responsabile dei loro contenuti né delle loro politiche sulla privacy.'] },
        { h: 'Legge applicabile', p: ['Le presenti note legali sono regolate dalla legge spagnola.'] },
      ],
    },
  },
  privacidad: {
    es: {
      title: 'Política de privacidad',
      updated: 'Última actualización: diciembre de 2026',
      sections: (o) => [
        { h: 'Responsable', p: [ownerLines(o, { name: 'Responsable', id: 'NIF', address: 'Domicilio', email: 'Contacto' })] },
        { h: 'Resumen', p: ['Esta web no usa cookies, no tiene formularios ni registro y no vende ni cede datos a nadie.'] },
        { h: 'Si me escribes', p: [`Si te pones en contacto por correo electrónico o por Instagram, usaré tu nombre, tu dirección de correo y lo que me cuentes solo para responderte y, si lo pides, preparar tu guía personalizada. La base legal es tu consentimiento y, en su caso, la relación que inicias al pedirme algo. Conservo los mensajes mientras dure la conversación y, después, el tiempo necesario para atender posibles obligaciones legales.`] },
        { h: 'Estadísticas de visitas', p: ['Para saber qué páginas se visitan uso Cloudflare Web Analytics (Cloudflare, Inc.). No usa cookies ni identifica a las personas: solo cuenta visitas de forma agregada (página, país, tipo de dispositivo, web de procedencia). Cloudflare está adherida al Marco de Privacidad de Datos UE-EE. UU.'] },
        { h: 'Alojamiento y mapa', p: ['La web está alojada en GitHub Pages (GitHub, Inc.), que, como cualquier servidor, recibe la dirección IP de quien visita la web para poder servirla y por seguridad. GitHub está adherida al Marco de Privacidad de Datos UE-EE. UU.', 'Las imágenes del mapa se cargan desde los servidores de OpenStreetMap (OpenStreetMap Foundation, Reino Unido), que reciben tu dirección IP al mostrarlas. Reino Unido cuenta con una decisión de adecuación de la Comisión Europea.'] },
        { h: 'Sitios guardados', p: ['Los sitios que guardas con el corazón se quedan solo en tu navegador (almacenamiento local de tu dispositivo). No se envían a ningún servidor y puedes borrarlos cuando quieras borrando los datos del navegador para esta web.'] },
        { h: 'Enlaces externos', p: ['Al abrir enlaces a Google Maps, Instagram u otras webs, se aplican sus propias políticas de privacidad.'] },
        { h: 'Tus derechos', p: [`Puedes pedir el acceso, la rectificación o la supresión de tus datos, oponerte a su tratamiento, pedir su limitación o su portabilidad escribiendo a <a href="mailto:${o.email}">${o.email}</a>. Si crees que no se han respetado tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).`] },
      ],
    },
    en: {
      title: 'Privacy policy',
      updated: 'Last updated: December 2026',
      sections: (o) => [
        { h: 'Data controller', p: [ownerLines(o, { name: 'Controller', id: 'Tax ID (NIF)', address: 'Address', email: 'Contact' })] },
        { h: 'In short', p: ['This website uses no cookies, has no forms or sign-up, and does not sell or share data with anyone.'] },
        { h: 'If you write to me', p: ['If you get in touch by email or Instagram, I will use your name, your email address and what you tell me only to reply and, if you ask for one, to prepare your personalised guide. The legal basis is your consent and, where applicable, the request you make. I keep messages for as long as the conversation lasts and afterwards only as long as needed to meet any legal obligations.'] },
        { h: 'Visitor statistics', p: ['To see which pages are visited I use Cloudflare Web Analytics (Cloudflare, Inc.). It uses no cookies and does not identify individuals: it only counts visits in aggregate (page, country, device type, referring website). Cloudflare participates in the EU-US Data Privacy Framework.'] },
        { h: 'Hosting and map', p: ['The website is hosted on GitHub Pages (GitHub, Inc.), which, like any web server, receives visitors’ IP addresses in order to serve the site and for security. GitHub participates in the EU-US Data Privacy Framework.', 'Map images are loaded from OpenStreetMap’s servers (OpenStreetMap Foundation, United Kingdom), which receive your IP address when displaying them. The United Kingdom has an adequacy decision from the European Commission.'] },
        { h: 'Saved places', p: ['Places you save with the heart stay only in your browser (your device’s local storage). They are never sent to a server, and you can delete them at any time by clearing your browser data for this site.'] },
        { h: 'External links', p: ['When you open links to Google Maps, Instagram or other websites, their own privacy policies apply.'] },
        { h: 'Your rights', p: [`You can request access to, correction or deletion of your data, object to its processing, or request its restriction or portability by writing to <a href="mailto:${o.email}">${o.email}</a>. If you believe your rights have not been respected, you can complain to the Spanish Data Protection Agency (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).`] },
      ],
    },
    it: {
      title: 'Informativa sulla privacy',
      updated: 'Ultimo aggiornamento: dicembre 2026',
      sections: (o) => [
        { h: 'Titolare del trattamento', p: [ownerLines(o, { name: 'Titolare', id: 'Codice fiscale (NIF)', address: 'Indirizzo', email: 'Contatto' })] },
        { h: 'In breve', p: ['Questo sito non usa cookie, non ha moduli né registrazione e non vende né cede dati a nessuno.'] },
        { h: 'Se mi scrivi', p: ['Se mi contatti via email o Instagram, userò il tuo nome, il tuo indirizzo email e ciò che mi racconti solo per risponderti e, se lo chiedi, per preparare la tua guida personalizzata. La base giuridica è il tuo consenso e, se del caso, la richiesta che mi fai. Conservo i messaggi per la durata della conversazione e, in seguito, solo per il tempo necessario ad adempiere eventuali obblighi di legge.'] },
        { h: 'Statistiche delle visite', p: ['Per sapere quali pagine vengono visitate uso Cloudflare Web Analytics (Cloudflare, Inc.). Non usa cookie e non identifica le persone: conta solo le visite in forma aggregata (pagina, paese, tipo di dispositivo, sito di provenienza). Cloudflare aderisce al Data Privacy Framework UE-USA.'] },
        { h: 'Hosting e mappa', p: ['Il sito è ospitato su GitHub Pages (GitHub, Inc.) che, come qualsiasi server, riceve l’indirizzo IP dei visitatori per poter mostrare il sito e per sicurezza. GitHub aderisce al Data Privacy Framework UE-USA.', 'Le immagini della mappa vengono caricate dai server di OpenStreetMap (OpenStreetMap Foundation, Regno Unito), che ricevono il tuo indirizzo IP per mostrarle. Il Regno Unito dispone di una decisione di adeguatezza della Commissione europea.'] },
        { h: 'Posti salvati', p: ['I posti che salvi con il cuore restano solo nel tuo browser (memoria locale del dispositivo). Non vengono mai inviati a un server e puoi cancellarli quando vuoi eliminando i dati del browser per questo sito.'] },
        { h: 'Link esterni', p: ['Quando apri link a Google Maps, Instagram o altri siti, si applicano le loro informative sulla privacy.'] },
        { h: 'I tuoi diritti', p: [`Puoi chiedere l’accesso, la rettifica o la cancellazione dei tuoi dati, opporti al trattamento o chiederne la limitazione o la portabilità scrivendo a <a href="mailto:${o.email}">${o.email}</a>. Se ritieni che i tuoi diritti non siano stati rispettati, puoi presentare reclamo all’Agenzia spagnola per la protezione dei dati (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).`] },
      ],
    },
  },
};
