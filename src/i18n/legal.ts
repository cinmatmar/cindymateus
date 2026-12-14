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
          'This website does not use analytics, advertising or tracking tools, and does not collect personal data on its own.',
          'If you email me, I receive your email address and the content of your message, and use them only to reply to you.',
          'If you book a consultation, the booking is handled by Cal.com on its own platform (name, email and the details you enter). Cal.com acts under its own privacy policy: https://cal.com/privacy.',
        ] },
        { h: 'Why and on what basis', p: ['To answer your enquiries and manage consultations you request (performance of a pre-contractual or contractual relationship, and your consent where applicable).'] },
        { h: 'How long we keep it', p: ['Only as long as needed for the purpose above, and for 30 days after our last contact, unless the law requires us to keep it longer.'] },
        { h: 'Your rights', p: [`You may request access, correction, deletion, restriction, portability or object to processing by writing to ${P.email}. You may also lodge a complaint with your data protection authority: Agencia Española de Protección de Datos (aepd.es).`] },
        { h: 'Fonts', p: ['Fonts are hosted on this site. No data is sent to Google or other font providers.'] },
      ],
    },
    notice: {
      title: 'Legal Notice',
      blocks: [
        { p: ['Draft for review.'] },
        { h: 'Website owner', ul: [`Name: ${P.name}`, `Tax ID: ${P.id}`, `Address: ${P.addr}`, `Email: ${P.email}`] },
        { h: 'Hosting', p: [P.host] },
        { h: 'Nature of the service', p: ['Individual consultations in entrepreneurial psychology and leadership. They are not therapy and do not replace psychological or medical care.'] },
        { h: 'Intellectual property', p: ['All texts, images and design on this site belong to Cindy Mateus unless stated otherwise. Reproduction without written permission is not allowed.'] },
        { h: 'Applicable law', p: ['Spanish law applies. Any dispute falls under the courts of Torrevieja, Spain, without prejudice to consumers’ mandatory rights.'] },
      ],
    },
    cookies: {
      title: 'Cookies',
      blocks: [
        { p: ['Draft for review.'] },
        { p: ['This website does not set cookies and does not use analytics or advertising trackers, so no cookie banner is shown.'] },
        { p: ['If you click a booking button you leave this site for Cal.com, which may use its own cookies. See their cookie policy: https://cal.com/privacy.'] },
        { p: ['If tracking tools are added in the future, this page will be updated and a consent banner added first.'] },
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
          'Ce site n’utilise ni outil d’analyse, ni publicité, ni traceur, et ne collecte aucune donnée personnelle par lui-même.',
          'Si vous m’écrivez, je reçois votre adresse e-mail et le contenu de votre message, uniquement pour vous répondre.',
          'Si vous réservez une consultation, la réservation se fait sur la plateforme Cal.com (nom, e-mail et informations saisies), selon sa propre politique de confidentialité : https://cal.com/privacy.',
        ] },
        { h: 'Finalité et base légale', p: ['Répondre à vos demandes et gérer les consultations que vous sollicitez (exécution de mesures précontractuelles ou du contrat, et votre consentement le cas échéant).'] },
        { h: 'Durée de conservation', p: ['Le temps nécessaire à la finalité ci-dessus, et 30 jours après notre dernier échange, sauf si la loi impose une conservation plus longue.'] },
        { h: 'Vos droits', p: [`Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité de vos données ou vous opposer à leur traitement en écrivant à ${P.email}. Vous pouvez aussi saisir l’autorité de protection des données : Agencia Española de Protección de Datos (aepd.es).`] },
        { h: 'Polices de caractères', p: ['Les polices sont hébergées sur ce site. Aucune donnée n’est transmise à Google ni à d’autres fournisseurs.'] },
      ],
    },
    notice: {
      title: 'Mentions légales',
      blocks: [
        { p: ['Projet à relire.'] },
        { h: 'Éditrice du site', ul: [`Nom : ${P.name}`, `Identifiant fiscal : ${P.id}`, `Adresse : ${P.addr}`, `E-mail : ${P.email}`] },
        { h: 'Hébergement', p: [P.host] },
        { h: 'Nature du service', p: ['Consultations individuelles en psychologie entrepreneuriale et leadership. Elles ne constituent pas une thérapie et ne remplacent pas un suivi psychologique ou médical.'] },
        { h: 'Propriété intellectuelle', p: ['Les textes, images et la conception de ce site appartiennent à Cindy Mateus, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.'] },
        { h: 'Droit applicable', p: ['Le droit espagnol s’applique. Tout litige relève des tribunaux de Torrevieja (Espagne), sans préjudice des droits impératifs des consommateurs.'] },
      ],
    },
    cookies: {
      title: 'Cookies',
      blocks: [
        { p: ['Projet à relire.'] },
        { p: ['Ce site ne dépose aucun cookie et n’utilise ni outil d’analyse ni traceur publicitaire. Aucun bandeau de consentement n’est donc affiché.'] },
        { p: ['En cliquant sur un bouton de réservation, vous quittez ce site pour Cal.com, qui peut utiliser ses propres cookies. Voir leur politique : https://cal.com/privacy.'] },
        { p: ['Si des outils de mesure sont ajoutés un jour, cette page sera mise à jour et un bandeau de consentement sera mis en place au préalable.'] },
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
          'Este site não utiliza ferramentas de análise, publicidade ou rastreio, e não recolhe dados pessoais por si só.',
          'Se me escrever por e-mail, recebo o seu endereço e o conteúdo da mensagem, que uso apenas para lhe responder.',
          'Se marcar uma consulta, a marcação é feita na plataforma Cal.com (nome, e-mail e dados que indicar), de acordo com a respetiva política de privacidade: https://cal.com/privacy.',
        ] },
        { h: 'Finalidade e fundamento', p: ['Responder aos seus pedidos e gerir as consultas que solicitar (execução de diligências pré-contratuais ou do contrato e, quando aplicável, o seu consentimento).'] },
        { h: 'Prazo de conservação', p: ['Apenas o tempo necessário para a finalidade acima e 30 dias após o nosso último contacto, salvo se a lei exigir uma conservação mais longa.'] },
        { h: 'Os seus direitos', p: [`Pode pedir acesso, retificação, apagamento, limitação, portabilidade ou opor-se ao tratamento dos seus dados, escrevendo para ${P.email}. Pode ainda apresentar reclamação à autoridade de controlo: Agencia Española de Protección de Datos (aepd.es).`] },
        { h: 'Tipos de letra', p: ['Os tipos de letra estão alojados neste site. Nenhum dado é enviado à Google ou a outros fornecedores.'] },
      ],
    },
    notice: {
      title: 'Aviso Legal',
      blocks: [
        { p: ['Rascunho para revisão.'] },
        { h: 'Titular do site', ul: [`Nome: ${P.name}`, `NIF: ${P.id}`, `Morada: ${P.addr}`, `E-mail: ${P.email}`] },
        { h: 'Alojamento', p: [P.host] },
        { h: 'Natureza do serviço', p: ['Consultas individuais de psicologia empreendedora e liderança. Não são terapia e não substituem o acompanhamento psicológico ou médico.'] },
        { h: 'Propriedade intelectual', p: ['Os textos, as imagens e o design deste site pertencem a Cindy Mateus, salvo indicação em contrário. É proibida a reprodução sem autorização escrita.'] },
        { h: 'Lei aplicável', p: ['Aplica-se a lei espanhola. Qualquer litígio é da competência dos tribunais de Torrevieja (Espanha), sem prejuízo dos direitos imperativos dos consumidores.'] },
      ],
    },
    cookies: {
      title: 'Cookies',
      blocks: [
        { p: ['Rascunho para revisão.'] },
        { p: ['Este site não instala cookies nem utiliza ferramentas de análise ou rastreio publicitário, pelo que não é apresentado nenhum aviso de cookies.'] },
        { p: ['Ao clicar num botão de marcação, sai deste site para o Cal.com, que pode usar os seus próprios cookies. Consulte a política deles: https://cal.com/privacy.'] },
        { p: ['Se, no futuro, forem adicionadas ferramentas de medição, esta página será atualizada e será primeiro apresentado um aviso de consentimento.'] },
      ],
    },
  },
};
