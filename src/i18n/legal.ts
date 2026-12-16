import type { Lang, LegalKey } from './index';

// DRAFT legal texts. Everything in [BRACKETS] must be completed and the texts
// reviewed by Cindy (and ideally a lawyer) before going live.
type Block = { h?: string; p?: string[]; ul?: string[] };
type Page = { title: string; blocks: Block[] };

const P = {
  name: 'DSIGNPOINT SC (“DsignPoint”)',
  id: 'CIF J42645499',
  addr: 'Torrevieja, Spain',
  email: 'hello@cindymateus.com',
  host: 'Infomaniak Network SA, Geneva, Switzerland',
};

export const legal: Record<Lang, Record<LegalKey, Page>> = {
  en: {
    privacy: {
      title: 'Privacy Policy',
      blocks: [
        { p: ['Draft for review. Last updated: 14 December 2026.'] },
        { h: 'Who is responsible', p: [`${P.name}, ${P.id}, ${P.addr}. Contact: ${P.email}.`] },
        { h: 'What data we handle', ul: [
          'This website uses Google Analytics 4 to measure visits, but only if you accept cookies in the banner. It does not use advertising tools. Without your consent, no analytics data is collected.',
          'If you email me, I receive your email address and the content of your message, and use them only to reply to you.',
          'If you book a consultation, the booking is handled by Cal.com on its own platform (name, email and the details you enter). Cal.com acts under its own privacy policy: https://cal.com/privacy.',
        ] },
        { h: 'Why and on what basis', p: ['To answer your enquiries and manage consultations you request (performance of a pre-contractual or contractual relationship, and your consent where applicable).'] },
        { h: 'How long we keep it', p: ['Only as long as needed for the purpose above, and for 30 days after our last contact, unless the law requires us to keep it longer.'] },
        { h: 'Your rights', p: [`You may request access, correction, deletion, restriction, portability or object to processing by writing to ${P.email}. You may also lodge a complaint with your data protection authority: Agencia Española de Protección de Datos (aepd.es).`] },
        { h: 'Analytics (Google Analytics)', p: ['If you accept, Google Analytics 4 (Google Ireland Limited, with Google LLC in the United States as processor) collects anonymous usage data such as pages viewed, approximate location, device and browser. Advertising features and Google signals are switched off. Data may be transferred to the United States under the EU-U.S. Data Privacy Framework or standard contractual clauses. The legal basis is your consent, which you can withdraw at any time with “Cookie settings” in the page footer. Retention in Google Analytics is limited to the period set in the account (maximum 14 months).'] },
        { h: 'Fonts', p: ['Fonts are hosted on this site. No data is sent to Google or other font providers.'] },
      ],
    },
    notice: {
      title: 'Legal Notice',
      blocks: [
        { p: ['Draft for review.'] },
        { h: 'Website owner', ul: [`Name: ${P.name}`, `Tax ID: ${P.id}`, `Address: ${P.addr}`, `Email: ${P.email}`] },
        { h: 'Hosting', p: [P.host] },
        { h: 'Nature of the service', p: ['Entrepreneurial Leadership Consulting, in individual sessions. These consultations are not therapy and do not replace psychological or medical care.'] },
        { h: 'Intellectual property', p: ['All texts, images and design on this site belong to Cindy Mateus unless stated otherwise. Reproduction without written permission is not allowed.'] },
        { h: 'Applicable law', p: ['Spanish law applies. Any dispute falls under the courts of Torrevieja, Spain, without prejudice to consumers’ mandatory rights.'] },
      ],
    },
    cookies: {
      title: 'Cookies',
      blocks: [
        { p: ['Draft for review.'] },
        { p: ['This website only sets cookies if you accept them in the cookie banner. If you decline, no cookie is set and no analytics script is loaded.'] },
        { h: 'Cookies used', ul: ['_ga (Google Analytics, 2 years): distinguishes visitors, to produce anonymous statistics.', '_ga_G-HMMXB4K88W (Google Analytics, 2 years): keeps the session state.', 'cm_consent (this site, stored in your browser, up to 6 months): remembers your choice.'] },
        { p: ['You can change or withdraw your choice at any time with “Cookie settings” in the page footer. Declining deletes the analytics cookies. You can also delete cookies in your browser settings.'] },
        { p: ['If you click a booking button you leave this site for Cal.com, which may use its own cookies. See their cookie policy: https://cal.com/privacy.'] },
      ],
    },
  },
  fr: {
    privacy: {
      title: 'Politique de confidentialité',
      blocks: [
        { p: ['Projet à relire. Dernière mise à jour : 14 décembre 2026.'] },
        { h: 'Responsable du traitement', p: [`${P.name}, ${P.id}, ${P.addr}. Contact : ${P.email}.`] },
        { h: 'Les données concernées', ul: [
          'Ce site utilise Google Analytics 4 pour mesurer la fréquentation, uniquement si vous acceptez les cookies dans le bandeau. Il n’utilise aucun outil publicitaire. Sans votre consentement, aucune donnée de mesure n’est collectée.',
          'Si vous m’écrivez, je reçois votre adresse e-mail et le contenu de votre message, uniquement pour vous répondre.',
          'Si vous réservez une consultation, la réservation se fait sur la plateforme Cal.com (nom, e-mail et informations saisies), selon sa propre politique de confidentialité : https://cal.com/privacy.',
        ] },
        { h: 'Finalité et base légale', p: ['Répondre à vos demandes et gérer les consultations que vous sollicitez (exécution de mesures précontractuelles ou du contrat, et votre consentement le cas échéant).'] },
        { h: 'Durée de conservation', p: ['Le temps nécessaire à la finalité ci-dessus, et 30 jours après notre dernier échange, sauf si la loi impose une conservation plus longue.'] },
        { h: 'Vos droits', p: [`Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité de vos données ou vous opposer à leur traitement en écrivant à ${P.email}. Vous pouvez aussi saisir l’autorité de protection des données : Agencia Española de Protección de Datos (aepd.es).`] },
        { h: 'Mesure d’audience (Google Analytics)', p: ['Si vous acceptez, Google Analytics 4 (Google Ireland Limited, avec Google LLC aux États-Unis comme sous-traitant) collecte des données d’usage anonymes : pages vues, localisation approximative, appareil et navigateur. Les fonctions publicitaires et les signaux Google sont désactivés. Les données peuvent être transférées aux États-Unis dans le cadre du EU-U.S. Data Privacy Framework ou de clauses contractuelles types. La base légale est votre consentement, que vous pouvez retirer à tout moment via « Paramètres des cookies » en bas de page. La durée de conservation dans Google Analytics est limitée à la période définie dans le compte (14 mois maximum).'] },
        { h: 'Polices de caractères', p: ['Les polices sont hébergées sur ce site. Aucune donnée n’est transmise à Google ni à d’autres fournisseurs de polices.'] },
      ],
    },
    notice: {
      title: 'Mentions légales',
      blocks: [
        { p: ['Projet à relire.'] },
        { h: 'Éditrice du site', ul: [`Nom : ${P.name}`, `Identifiant fiscal : ${P.id}`, `Adresse : ${P.addr}`, `E-mail : ${P.email}`] },
        { h: 'Hébergement', p: [P.host] },
        { h: 'Nature du service', p: ['Conseil en leadership entrepreneurial, en séances individuelles. Ces consultations ne constituent pas une thérapie et ne remplacent pas un suivi psychologique ou médical.'] },
        { h: 'Propriété intellectuelle', p: ['Les textes, images et la conception de ce site appartiennent à Cindy Mateus, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.'] },
        { h: 'Droit applicable', p: ['Le droit espagnol s’applique. Tout litige relève des tribunaux de Torrevieja (Espagne), sans préjudice des droits impératifs des consommateurs.'] },
      ],
    },
    cookies: {
      title: 'Cookies',
      blocks: [
        { p: ['Projet à relire.'] },
        { p: ['Ce site ne dépose de cookies que si vous les acceptez dans le bandeau. Si vous refusez, aucun cookie n’est déposé et aucun script de mesure n’est chargé.'] },
        { h: 'Cookies utilisés', ul: ['_ga (Google Analytics, 2 ans) : distingue les visiteurs afin de produire des statistiques anonymes.', '_ga_G-HMMXB4K88W (Google Analytics, 2 ans) : conserve l’état de la session.', 'cm_consent (ce site, stocké dans votre navigateur, 6 mois maximum) : mémorise votre choix.'] },
        { p: ['Vous pouvez modifier ou retirer votre choix à tout moment via « Paramètres des cookies » en bas de page. Un refus supprime les cookies de mesure. Vous pouvez aussi supprimer les cookies dans les paramètres de votre navigateur.'] },
        { p: ['En cliquant sur un bouton de réservation, vous quittez ce site pour Cal.com, qui peut utiliser ses propres cookies. Voir leur politique : https://cal.com/privacy.'] },
      ],
    },
  },
  pt: {
    privacy: {
      title: 'Política de Privacidade',
      blocks: [
        { p: ['Rascunho para revisão. Última atualização: 14 de dezembro de 2026.'] },
        { h: 'Responsável pelo tratamento', p: [`${P.name}, ${P.id}, ${P.addr}. Contacto: ${P.email}.`] },
        { h: 'Que dados são tratados', ul: [
          'Este site utiliza o Google Analytics 4 para medir as visitas, apenas se aceitar os cookies no aviso. Não utiliza ferramentas de publicidade. Sem o seu consentimento, não são recolhidos dados de medição.',
          'Se me escrever por e-mail, recebo o seu endereço e o conteúdo da mensagem, que uso apenas para lhe responder.',
          'Se marcar uma consulta, a marcação é feita na plataforma Cal.com (nome, e-mail e dados que indicar), de acordo com a respetiva política de privacidade: https://cal.com/privacy.',
        ] },
        { h: 'Finalidade e fundamento', p: ['Responder aos seus pedidos e gerir as consultas que solicitar (execução de diligências pré-contratuais ou do contrato e, quando aplicável, o seu consentimento).'] },
        { h: 'Prazo de conservação', p: ['Apenas o tempo necessário para a finalidade acima e 30 dias após o nosso último contacto, salvo se a lei exigir uma conservação mais longa.'] },
        { h: 'Os seus direitos', p: [`Pode pedir acesso, retificação, apagamento, limitação, portabilidade ou opor-se ao tratamento dos seus dados, escrevendo para ${P.email}. Pode ainda apresentar reclamação à autoridade de controlo: Agencia Española de Protección de Datos (aepd.es).`] },
        { h: 'Análise de audiência (Google Analytics)', p: ['Se aceitar, o Google Analytics 4 (Google Ireland Limited, com a Google LLC nos Estados Unidos como subcontratante) recolhe dados de utilização anónimos: páginas vistas, localização aproximada, dispositivo e navegador. As funcionalidades de publicidade e os sinais Google estão desativados. Os dados podem ser transferidos para os Estados Unidos ao abrigo do EU-U.S. Data Privacy Framework ou de cláusulas contratuais-tipo. O fundamento jurídico é o seu consentimento, que pode retirar a qualquer momento em “Definições de cookies”, no rodapé da página. A conservação no Google Analytics está limitada ao período definido na conta (máximo de 14 meses).'] },
        { h: 'Tipos de letra', p: ['Os tipos de letra estão alojados neste site. Nenhum dado é enviado à Google ou a outros fornecedores.'] },
      ],
    },
    notice: {
      title: 'Aviso Legal',
      blocks: [
        { p: ['Rascunho para revisão.'] },
        { h: 'Titular do site', ul: [`Nome: ${P.name}`, `NIF: ${P.id}`, `Morada: ${P.addr}`, `E-mail: ${P.email}`] },
        { h: 'Alojamento', p: [P.host] },
        { h: 'Natureza do serviço', p: ['Consultoria em liderança empreendedora, em sessões individuais. Estas consultas não são terapia e não substituem o acompanhamento psicológico ou médico.'] },
        { h: 'Propriedade intelectual', p: ['Os textos, as imagens e o design deste site pertencem a Cindy Mateus, salvo indicação em contrário. É proibida a reprodução sem autorização escrita.'] },
        { h: 'Lei aplicável', p: ['Aplica-se a lei espanhola. Qualquer litígio é da competência dos tribunais de Torrevieja (Espanha), sem prejuízo dos direitos imperativos dos consumidores.'] },
      ],
    },
    cookies: {
      title: 'Cookies',
      blocks: [
        { p: ['Rascunho para revisão.'] },
        { p: ['Este site só instala cookies se os aceitar no aviso de cookies. Se recusar, não é instalado nenhum cookie e não é carregado nenhum script de medição.'] },
        { h: 'Cookies utilizados', ul: ['_ga (Google Analytics, 2 anos): distingue visitantes, para produzir estatísticas anónimas.', '_ga_G-HMMXB4K88W (Google Analytics, 2 anos): mantém o estado da sessão.', 'cm_consent (este site, guardado no seu navegador, até 6 meses): memoriza a sua escolha.'] },
        { p: ['Pode alterar ou retirar a sua escolha a qualquer momento em “Definições de cookies”, no rodapé da página. Ao recusar, os cookies de medição são eliminados. Pode também eliminar cookies nas definições do navegador.'] },
        { p: ['Ao clicar num botão de marcação, sai deste site para o Cal.com, que pode usar os seus próprios cookies. Consulte a política deles: https://cal.com/privacy.'] },
      ],
    },
  },
};
