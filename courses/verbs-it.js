// ════════════════════════════════════════
//  CONJUGAISON — ITALIEN
//  Présent et subjonctif : saisis pour les irréguliers, dérivés pour les réguliers.
//  Imparfait, futur, conditionnel, participe, gérondif, passé composé et impératif
//  sont dérivés de l'infinitif, avec les exceptions saisies explicitement.
// ════════════════════════════════════════
window.CJ = window.CJ || {};
(() => {

const P = ['io', 'tu', 'lui/lei/Lei', 'noi', 'voi', 'loro'];
const sp = s => s.split(' ');
const group = vb => vb.inf.slice(-3);            // are / ere / ire
const stem = vb => vb.inf.slice(0, -3);
// Orthographe : cerc + i → cerchi ; mangi + iamo → mangiamo
const join = (st, end, grp) => {
  if (grp === 'are' && /[cg]$/.test(st) && /^[ie]/.test(end)) return st + 'h' + end;
  if (/i$/.test(st) && /^i/.test(end)) return st + end.slice(1);
  return st + end;
};
const END = {
  presente:   { are: 'o i a iamo ate ano', ere: 'o i e iamo ete ono', ire: 'o i e iamo ite ono', isc: 'isco isci isce iamo ite iscono' },
  congiuntivo: { are: 'i i i iamo iate ino', ere: 'a a a iamo iate ano', ire: 'a a a iamo iate ano', isc: 'isca isca isca iamo iate iscano' },
  imperfetto: { are: 'avo avi ava avamo avate avano', ere: 'evo evi eva evamo evate evano', ire: 'ivo ivi iva ivamo ivate ivano' },
};
const cls = vb => vb.isc ? 'isc' : group(vb);
const regular = (vb, tid) => sp(END[tid][tid === 'imperfetto' ? group(vb) : cls(vb)]).map(e => join(stem(vb), e, group(vb)));

const verbs = [];
// v(infinitif, traduction, { [pr], [cj], [imp], [fut], [pp], [ger], [impT], [impV], aux, [isc], [modal] }, irrégulier ?, top ?, exemples)
const v = (inf, fr, f, irr, top, examples) => verbs.push({ id: inf, inf, fr, aux: 'avere', ...f, irr, top, examples });

v('essere', 'être', { pr: 'sono sei è siamo siete sono', cj: 'sia sia sia siamo siate siano', imp: 'ero eri era eravamo eravate erano', fut: 'sar', pp: 'stato', impT: 'sii', impV: 'siate', aux: 'essere' }, true, true,
  [['Sono francese.', 'Je suis française.'], ['Siamo stati a Roma.', 'Nous avons été à Rome.'], ['Spero che sia vero.', 'J\'espère que c\'est vrai.']]);
v('avere', 'avoir', { pr: 'ho hai ha abbiamo avete hanno', cj: 'abbia abbia abbia abbiamo abbiate abbiano', fut: 'avr', impT: 'abbi', impV: 'abbiate' }, true, true,
  [['Ho due figli.', 'J\'ai deux enfants.'], ['Hai fame?', 'Tu as faim ?'], ['Abbiamo avuto fortuna.', 'Nous avons eu de la chance.']]);
v('andare', 'aller', { pr: 'vado vai va andiamo andate vanno', cj: 'vada vada vada andiamo andiate vadano', fut: 'andr', impT: "va'", aux: 'essere' }, true, true,
  [['Vado al mare.', 'Je vais à la mer.'], ['Siamo andati a Napoli.', 'Nous sommes allés à Naples.'], ['Andiamo!', 'Allons-y !']]);
v('fare', 'faire', { pr: 'faccio fai fa facciamo fate fanno', cj: 'faccia faccia faccia facciamo facciate facciano', imp: 'facevo facevi faceva facevamo facevate facevano', fut: 'far', pp: 'fatto', ger: 'facendo', impT: "fa'" }, true, true,
  [['Che cosa fai?', 'Qu\'est-ce que tu fais ?'], ['Ho fatto una passeggiata.', 'J\'ai fait une promenade.'], ['Fa caldo.', 'Il fait chaud.']]);
v('dire', 'dire', { pr: 'dico dici dice diciamo dite dicono', cj: 'dica dica dica diciamo diciate dicano', imp: 'dicevo dicevi diceva dicevamo dicevate dicevano', fut: 'dir', pp: 'detto', ger: 'dicendo', impT: "di'" }, true, true,
  [['Come si dice in italiano?', 'Comment dit-on en italien ?'], ['Ha detto di sì.', 'Il a dit oui.'], ['Mi dica!', 'Je vous écoute !']]);
v('venire', 'venir', { pr: 'vengo vieni viene veniamo venite vengono', cj: 'venga venga venga veniamo veniate vengano', fut: 'verr', pp: 'venuto', aux: 'essere' }, true, true,
  [['Vieni a cena?', 'Tu viens dîner ?'], ['Sono venuti in treno.', 'Ils sont venus en train.'], ['Verrò domani.', 'Je viendrai demain.']]);
v('potere', 'pouvoir', { pr: 'posso puoi può possiamo potete possono', cj: 'possa possa possa possiamo possiate possano', fut: 'potr', modal: true }, true, true,
  [['Posso pagare con la carta?', 'Je peux payer par carte ?'], ['Non ho potuto venire.', 'Je n\'ai pas pu venir.'], ['Potrebbe aiutarmi?', 'Pourriez-vous m\'aider ?']]);
v('volere', 'vouloir', { pr: 'voglio vuoi vuole vogliamo volete vogliono', cj: 'voglia voglia voglia vogliamo vogliate vogliano', fut: 'vorr', modal: true }, true, true,
  [['Vuoi un caffè?', 'Tu veux un café ?'], ['Vorrei una camera.', 'Je voudrais une chambre.'], ['Ti voglio bene.', 'Je t\'aime (affection).']]);
v('dovere', 'devoir', { pr: 'devo devi deve dobbiamo dovete devono', cj: 'debba debba debba dobbiamo dobbiate debbano', fut: 'dovr', modal: true }, true, true,
  [['Devo partire.', 'Je dois partir.'], ['Abbiamo dovuto aspettare.', 'Nous avons dû attendre.'], ['Dovresti riposare.', 'Tu devrais te reposer.']]);
v('sapere', 'savoir', { pr: 'so sai sa sappiamo sapete sanno', cj: 'sappia sappia sappia sappiamo sappiate sappiano', fut: 'sapr', impT: 'sappi', impV: 'sappiate' }, true, false,
  [['Non lo so.', 'Je ne sais pas.'], ['Sai nuotare?', 'Tu sais nager ?'], ['L\'ho saputo ieri.', 'Je l\'ai appris hier.']]);
v('stare', 'être, rester (état)', { pr: 'sto stai sta stiamo state stanno', cj: 'stia stia stia stiamo stiate stiano', fut: 'star', impT: "sta'", aux: 'essere' }, true, false,
  [['Come stai?', 'Comment vas-tu ?'], ['Sto bene, grazie.', 'Je vais bien, merci.'], ['Stai tranquilla!', 'Sois tranquille !']]);
v('dare', 'donner', { pr: 'do dai dà diamo date danno', cj: 'dia dia dia diamo diate diano', fut: 'dar', impT: "da'" }, true, false,
  [['Mi dai una mano?', 'Tu me donnes un coup de main ?'], ['Le ho dato un regalo.', 'Je lui ai donné un cadeau.'], ['La camera dà sul mare.', 'La chambre donne sur la mer.']]);
v('uscire', 'sortir', { pr: 'esco esci esce usciamo uscite escono', cj: 'esca esca esca usciamo usciate escano', aux: 'essere' }, true, false,
  [['Esci stasera?', 'Tu sors ce soir ?'], ['Siamo usciti tardi.', 'Nous sommes sortis tard.'], ['Esca dalla porta a destra.', 'Sortez par la porte de droite.']]);
v('bere', 'boire', { pr: 'bevo bevi beve beviamo bevete bevono', cj: 'beva beva beva beviamo beviate bevano', imp: 'bevevo bevevi beveva bevevamo bevevate bevevano', fut: 'berr', pp: 'bevuto', ger: 'bevendo' }, true, false,
  [['Cosa bevi?', 'Qu\'est-ce que tu bois ?'], ['Abbiamo bevuto un Chianti.', 'Nous avons bu un Chianti.'], ['Beva molta acqua.', 'Buvez beaucoup d\'eau.']]);
v('vedere', 'voir', { pr: 'vedo vedi vede vediamo vedete vedono', cj: 'veda veda veda vediamo vediate vedano', fut: 'vedr', pp: 'visto' }, true, false,
  [['Vedi il mare da qui?', 'Tu vois la mer d\'ici ?'], ['Abbiamo visto un bel film.', 'Nous avons vu un beau film.'], ['Ci vediamo domani!', 'On se voit demain !']]);
v('rimanere', 'rester', { pr: 'rimango rimani rimane rimaniamo rimanete rimangono', cj: 'rimanga rimanga rimanga rimaniamo rimaniate rimangano', fut: 'rimarr', pp: 'rimasto', aux: 'essere' }, true, false,
  [['Rimango a casa stasera.', 'Je reste à la maison ce soir.'], ['Siamo rimasti una settimana.', 'Nous sommes restés une semaine.'], ['Rimanga in linea.', 'Restez en ligne.']]);
v('prendere', 'prendre', { pp: 'preso' }, true, true,
  [['Prendo un caffè.', 'Je prends un café.'], ['Ho preso il treno.', 'J\'ai pris le train.'], ['Prenda la seconda a destra.', 'Prenez la deuxième à droite.']]);
v('mettere', 'mettre', { pp: 'messo' }, true, false,
  [['Dove metto la valigia?', 'Où je mets la valise ?'], ['Ho messo le chiavi sul tavolo.', 'J\'ai mis les clés sur la table.'], ['Mettiti la giacca.', 'Mets ta veste.']]);
v('scrivere', 'écrire', { pp: 'scritto' }, true, false,
  [['Ti scrivo domani.', 'Je t\'écris demain.'], ['Hai scritto alla nonna?', 'Tu as écrit à mamie ?'], ['Scriva qui il Suo nome.', 'Écrivez votre nom ici.']]);
v('leggere', 'lire', { pp: 'letto' }, true, false,
  [['Leggo il giornale ogni mattina.', 'Je lis le journal chaque matin.'], ['Hai già letto questo libro?', 'Tu as déjà lu ce livre ?'], ['Legga attentamente.', 'Lisez attentivement.']]);
v('chiudere', 'fermer', { pp: 'chiuso' }, true, false,
  [['A che ora chiude il museo?', 'À quelle heure ferme le musée ?'], ['Ho chiuso la porta a chiave.', 'J\'ai fermé la porte à clé.'], ['Chiudi la finestra, per favore.', 'Ferme la fenêtre, s\'il te plaît.']]);
v('aprire', 'ouvrir', { pp: 'aperto' }, true, false,
  [['Il negozio apre alle nove.', 'Le magasin ouvre à neuf heures.'], ['Chi ha aperto la finestra?', 'Qui a ouvert la fenêtre ?'], ['Apri la porta!', 'Ouvre la porte !']]);
v('vivere', 'vivre', { fut: 'vivr', pp: 'vissuto' }, true, false,
  [['Vivo a Sète.', 'Je vis à Sète.'], ['Ho vissuto due anni a Roma.', 'J\'ai vécu deux ans à Rome.'], ['Vivremo in campagna.', 'Nous vivrons à la campagne.']]);
v('conoscere', 'connaître', { pp: 'conosciuto' }, true, false,
  [['Conosci Firenze?', 'Tu connais Florence ?'], ['Ci siamo conosciuti a Roma.', 'Nous nous sommes rencontrés à Rome.'], ['Voglio che tu conosca i miei.', 'Je veux que tu connaisses mes parents.']]);
v('parlare', 'parler', {}, false, true,
  [['Parla francese?', 'Vous parlez français ?'], ['Abbiamo parlato per ore.', 'Nous avons parlé pendant des heures.'], ['Parli più piano, per favore.', 'Parlez plus lentement, s\'il vous plaît.']]);
v('mangiare', 'manger', {}, false, true,
  [['Mangiamo alle otto.', 'Nous mangeons à huit heures.'], ['Ho mangiato troppo!', 'J\'ai trop mangé !'], ['Mangia, che si raffredda!', 'Mange, ça va refroidir !']]);
v('lavorare', 'travailler', {}, false, true,
  [['Lavoro in un ristorante.', 'Je travaille dans un restaurant.'], ['Ho lavorato fino a tardi.', 'J\'ai travaillé jusque tard.'], ['Lavoreremo insieme.', 'Nous travaillerons ensemble.']]);
v('abitare', 'habiter', {}, false, false,
  [['Abito vicino al porto.', 'J\'habite près du port.'], ['Abitavamo in centro.', 'Nous habitions dans le centre.'], ['Dove abiti?', 'Où habites-tu ?']]);
v('comprare', 'acheter', {}, false, false,
  [['Compro il pane qui.', 'J\'achète le pain ici.'], ['Ho comprato un regalo.', 'J\'ai acheté un cadeau.'], ['Compreremo una casa.', 'Nous achèterons une maison.']]);
v('cercare', 'chercher', {}, false, false,
  [['Cerco la stazione.', 'Je cherche la gare.'], ['Cerchiamo un ristorante.', 'Nous cherchons un restaurant.'], ['Ho cercato dappertutto.', 'J\'ai cherché partout.']]);
v('pagare', 'payer', {}, false, false,
  [['Pago io!', 'C\'est moi qui paie !'], ['Hai già pagato?', 'Tu as déjà payé ?'], ['Paghi alla cassa.', 'Payez à la caisse.']]);
v('arrivare', 'arriver', { aux: 'essere' }, false, false,
  [['A che ora arriva il treno?', 'À quelle heure arrive le train ?'], ['Sono arrivata ieri.', 'Je suis arrivée hier.'], ['Quando arriverai?', 'Quand arriveras-tu ?']]);
v('tornare', 'rentrer, revenir', { aux: 'essere' }, false, false,
  [['Torno subito.', 'Je reviens tout de suite.'], ['Siamo tornati tardi.', 'Nous sommes rentrés tard.'], ['Tornerò l\'anno prossimo.', 'Je reviendrai l\'année prochaine.']]);
v('vendere', 'vendre', {}, false, false,
  [['Vendono frutta al mercato.', 'Ils vendent des fruits au marché.'], ['Ho venduto la macchina.', 'J\'ai vendu la voiture.'], ['Si vende casa.', 'Maison à vendre.']]);
v('credere', 'croire', {}, false, false,
  [['Credo di sì.', 'Je crois que oui.'], ['Non ci credo!', 'Je n\'y crois pas !'], ['Credevo che fosse chiuso.', 'Je croyais que c\'était fermé.']]);
v('dormire', 'dormir', {}, false, false,
  [['Dormo male quando fa caldo.', 'Je dors mal quand il fait chaud.'], ['Hai dormito bene?', 'Tu as bien dormi ?'], ['I bambini stanno dormendo.', 'Les enfants dorment.']]);
v('partire', 'partir', { aux: 'essere' }, false, false,
  [['Parto domani.', 'Je pars demain.'], ['Il treno è partito.', 'Le train est parti.'], ['Partiremo all\'alba.', 'Nous partirons à l\'aube.']]);
v('sentire', 'entendre, sentir', {}, false, false,
  [['Senti questa musica!', 'Écoute cette musique !'], ['Non ho sentito niente.', 'Je n\'ai rien entendu.'], ['Senta, scusi…', 'Écoutez, excusez-moi…']]);
v('finire', 'finir', { isc: true }, false, false,
  [['Finisco alle sei.', 'Je finis à six heures.'], ['Hai finito?', 'Tu as fini ?'], ['Finiamo dopo!', 'On finit après !']]);
v('capire', 'comprendre', { isc: true }, false, true,
  [['Non capisco.', 'Je ne comprends pas.'], ['Hai capito?', 'Tu as compris ?'], ['Spero che tu capisca.', 'J\'espère que tu comprends.']]);
v('preferire', 'préférer', { isc: true }, false, false,
  [['Preferisco il mare.', 'Je préfère la mer.'], ['Cosa preferisci?', 'Qu\'est-ce que tu préfères ?'], ['Preferirei restare.', 'Je préférerais rester.']]);

// ── Dérivations ──
const regFutStem = vb => {
  const st = stem(vb);
  if (group(vb) === 'ire') return st + 'ir';
  if (/[cg]i$/.test(st)) return st.slice(0, -1) + 'er';                        // mangi → mangerò
  return group(vb) === 'are' && /[cg]$/.test(st) ? st + 'her' : st + 'er';     // cerc → cercherò
};
const futStem = vb => vb.fut || regFutStem(vb);
const regPart = vb => stem(vb) + { are: 'ato', ere: 'uto', ire: 'ito' }[group(vb)];
const regGer = vb => stem(vb) + (group(vb) === 'are' ? 'ando' : 'endo');
const AVERE = sp('ho hai ha abbiamo avete hanno');
const ESSERE = sp('sono sei è siamo siete sono');
const STARE = sp('sto stai sta stiamo state stanno');
// Avec « essere », le participe s'accorde : andato/a, andati/e
const agree = (part, pi) => pi < 3 ? part.replace(/o$/, 'o/a') : part.replace(/o$/, 'i/e');
const passato = (vb, part) => (vb.aux === 'essere' ? ESSERE : AVERE).map((a, pi) => `${a} ${vb.aux === 'essere' ? agree(part, pi) : part}`);
verbs.forEach(vb => {
  if (vb.refl) return;
  if (!vb.pr) vb.pr = regular(vb, 'presente').join(' ');
  if (!vb.cj) vb.cj = regular(vb, 'congiuntivo').join(' ');
  vb.part = vb.pp || regPart(vb);
  vb.gerund = vb.ger || regGer(vb);
});
// Impératif « tu » : -are → 3e pers. (parla), -ere / -ire → 2e pers. (prendi, dormi)
const impTu = (vb, pr) => vb.impT || (group(vb) === 'are' ? pr[2] : pr[1]);

const tenses = [
  {
    id: 'presente', level: 'A1', name: 'Presente (présent)', short: 'Presente',
    forms: vb => sp(vb.pr),
    usage: 'Les habitudes et les faits : <b>Lavoro</b> in un ristorante. Très souvent aussi pour le futur proche : <b>Domani vado</b> a Roma.',
    formation: `<b>-ARE</b> : o, i, a, iamo, ate, ano · <b>-ERE</b> : o, i, e, iamo, ete, ono · <b>-IRE</b> : o, i, e, iamo, ite, ono.<br>Beaucoup de verbes en -ire ajoutent <b>-isc-</b> (fin<b>isc</b>o, cap<b>isc</b>i). Irréguliers fréquents : sono, ho, vado, faccio, dico, vengo, posso, voglio, devo.`,
    tip: '« Lei » (vous de politesse) se conjugue comme « lui / lei » : (Lei) parla francese?',
    examples: [['Abito a Sète.', 'J\'habite à Sète.'], ['Parli italiano?', 'Tu parles italien ?'], ['Non capisco.', 'Je ne comprends pas.']],
    lessons: ['it_a1_1_2', 'it_a1_2_1', 'it_a1_4_1', 'it_a1_4_2'],
  },
  {
    id: 'progressivo', level: 'A2', name: 'Stare + gérondif (action en cours)', short: 'Stare + -ando',
    forms: vb => STARE.map(s => `${s} ${vb.gerund}`),
    usage: 'Ce qui se passe <b>en ce moment</b> : <b>Sto lavorando</b> (je suis en train de travailler).',
    formation: `<b>stare</b> + gérondif : -ARE → <b>-ando</b> (parlando), -ERE / -IRE → <b>-endo</b> (prendendo, dormendo).<br>Irréguliers : facendo, dicendo, bevendo.`,
    tip: 'Seulement pour une action en cours : pour une habitude, on garde le présent.',
    examples: [['Sta piovendo.', 'Il pleut.'], ['Cosa stai facendo?', 'Qu\'est-ce que tu fais ?'], ['Stiamo cenando.', 'Nous sommes en train de dîner.']],
    lessons: ['it_a2_4_1'],
  },
  {
    id: 'passato', level: 'A2', name: 'Passato prossimo (passé composé)', short: 'Passato pross.',
    forms: vb => passato(vb, vb.part),
    usage: 'LE passé de la conversation : une action terminée. <b>Ieri ho mangiato</b> una pizza. <b>Sono andata</b> a Roma.',
    formation: `<b>avere</b> ou <b>essere</b> (verbes de mouvement, de changement, pronominaux) + participe (-ato, -uto, -ito).<br>Avec <b>essere</b>, le participe s'accorde : andat<b>o</b> / andat<b>a</b> / andat<b>i</b> / andat<b>e</b>.<br>Participes irréguliers : fatto, detto, visto, preso, messo, scritto, letto, aperto, chiuso, bevuto, venuto, rimasto, stato.`,
    tip: 'Ici, « o/a » et « i/e » : écrivez la forme de votre genre (« sono andata » si vous êtes une femme), les deux sont acceptées.',
    examples: [['Ho visto un bel film.', 'J\'ai vu un beau film.'], ['Sei mai stata in Sicilia?', 'Tu es déjà allée en Sicile ?'], ['Siamo partiti alle sei.', 'Nous sommes partis à six heures.']],
    lessons: ['it_a2_3_1', 'it_a2_3_2', 'it_a2_3_3'],
  },
  {
    id: 'futuro', level: 'A2', name: 'Futuro semplice (futur)', short: 'Futuro',
    forms: vb => sp('ò ai à emo ete anno').map(e => futStem(vb) + e),
    usage: 'Projets, promesses, prévisions : <b>Andrò</b> in Puglia. Aussi une supposition : <b>Saranno</b> le otto (il doit être huit heures).',
    formation: `Infinitif sans -e, avec <b>-are → -er-</b> : parler<b>ò</b>, parler<b>ai</b>, parler<b>à</b>, parler<b>emo</b>, parler<b>ete</b>, parler<b>anno</b>.<br>Irréguliers : sarò, avrò, andrò, farò, verrò, potrò, vorrò, dovrò, saprò, vedrò, berrò, rimarrò.`,
    tip: 'Pas de futur proche « aller + infinitif » en italien : « Domani vado » ou « domani andrò ».',
    examples: [['Domani pioverà.', 'Demain, il pleuvra.'], ['Ti chiamerò stasera.', 'Je t\'appellerai ce soir.'], ['Saremo in ritardo.', 'Nous serons en retard.']],
    lessons: ['it_a2_4_2', 'it_b1_3_3'],
  },
  {
    id: 'imperativo', level: 'A2', name: 'Imperativo (impératif)', short: 'Imperativo',
    persons: ['tu', 'Lei', 'noi', 'voi'],
    only: vb => !vb.modal,
    forms: vb => { const pr = sp(vb.pr), cj = sp(vb.cj); return [impTu(vb, pr), cj[2], pr[3], vb.impV || pr[4]]; },
    usage: 'Donner une indication, un conseil, un ordre : <b>Giri</b> a destra (Lei). <b>Vieni</b> qui! <b>Andiamo!</b>',
    formation: `<b>tu</b> : -are → <b>-a</b> (parla), -ere / -ire → <b>-i</b> (prendi, dormi) · <b>Lei</b> = forme du subjonctif (parli, prenda, vada) · <b>noi / voi</b> = présent (andiamo, venite).<br>Irréguliers à « tu » : va', fa', di', da', sta', sii, abbi.`,
    tip: 'À la forme négative avec « tu », on utilise l\'infinitif : « Non parlare! », « Non andare! ».',
    examples: [['Vada sempre dritto.', 'Allez tout droit.'], ['Dimmi la verità!', 'Dis-moi la vérité !'], ['Non preoccuparti!', 'Ne t\'inquiète pas !']],
    lessons: ['it_a2_2_1'],
  },
  {
    id: 'imperfetto', level: 'B1', name: 'Imperfetto (imparfait)', short: 'Imperfetto',
    forms: vb => vb.imp ? sp(vb.imp) : regular(vb, 'imperfetto'),
    usage: 'Le <b>décor</b>, les <b>habitudes passées</b>, une action <b>en cours</b> dans le passé — comme l\'imparfait français.',
    formation: `<b>-ARE</b> : avo, avi, ava, avamo, avate, avano · <b>-ERE</b> : evo, evi… · <b>-IRE</b> : ivo, ivi…<br>Irréguliers : <b>ero</b> (essere), <b>facevo</b>, <b>dicevo</b>, <b>bevevo</b>.`,
    tip: 'Le temps le plus régulier de l\'italien, employé presque exactement comme en français.',
    examples: [['Da piccola abitavo in campagna.', 'Petite, j\'habitais à la campagne.'], ['Pioveva molto.', 'Il pleuvait beaucoup.'], ['Andavamo al mare ogni estate.', 'Nous allions à la mer chaque été.']],
    lessons: ['it_b1_2_1', 'it_b1_2_2'],
  },
  {
    id: 'condizionale', level: 'B2', name: 'Condizionale (conditionnel)', short: 'Condizionale',
    forms: vb => sp('ei esti ebbe emmo este ebbero').map(e => futStem(vb) + e),
    usage: 'Politesse et hypothèses : <b>Vorrei</b> un caffè. Se avessi tempo, <b>viaggerei</b>.',
    formation: `Radical du futur + <b>ei, esti, ebbe, emmo, este, ebbero</b> : parler<b>ei</b>, sar<b>ei</b>, andr<b>ei</b>, vorr<b>ei</b>.`,
    tip: 'Jamais de conditionnel après « se » : « Se avessi » (pas « se avrei »).',
    examples: [['Mi piacerebbe vivere in Italia.', 'J\'aimerais vivre en Italie.'], ['Potresti aiutarmi?', 'Tu pourrais m\'aider ?'], ['Sarebbe fantastico.', 'Ce serait fantastique.']],
    lessons: ['it_b2_1_3'],
  },
  {
    id: 'congiuntivo', level: 'B2', name: 'Congiuntivo presente (subjonctif)', short: 'Congiuntivo',
    forms: vb => sp(vb.cj),
    usage: 'Après <b>penso che, credo che</b> (oui : même à l\'affirmatif !), <b>spero che, voglio che, bisogna che, benché, prima che</b>.',
    formation: `<b>-ARE</b> : i, i, i, iamo, iate, ino · <b>-ERE / -IRE</b> : a, a, a, iamo, iate, ano.<br>Irréguliers : sia, abbia, vada, faccia, dica, venga, possa, voglia, debba, sappia, stia, dia.`,
    tip: '« Penso che sia vero » : là où le français met l\'indicatif (je pense que c\'est vrai), l\'italien met le subjonctif.',
    examples: [['Penso che sia una buona idea.', 'Je pense que c\'est une bonne idée.'], ['Spero che tu stia bene.', 'J\'espère que tu vas bien.'], ['Bisogna che partiamo.', 'Il faut que nous partions.']],
    lessons: ['it_b2_1_1', 'it_b2_1_2'],
  },
];

// ── Verbes pronominaux (chiamarsi, alzarsi…) : le pronom va AVANT le verbe conjugué ──
const PRON = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
const r = (base, fr, q, f, irr, top, examples) => {
  const vb = { id: base.slice(0, -1) + 'si', inf: base.slice(0, -1) + 'si', base, refl: true, fr, q, irr, top, examples, ...f };
  const b = { inf: base, isc: f.isc };
  vb.pr = vb.pr || regular(b, 'presente').join(' ');
  vb.part = regPart(b);
  verbs.push(vb);
};
r('chiamare', 's\'appeler', 'Come', {}, false, true,
  [['Mi chiamo Claire.', 'Je m\'appelle Claire.'], ['Come ti chiami?', 'Comment t\'appelles-tu ?'], ['Come si chiama Lei?', 'Comment vous appelez-vous ?']]);
r('alzare', 'se lever', 'A che ora', {}, false, true,
  [['Mi alzo alle sette.', 'Je me lève à sept heures.'], ['A che ora ti alzi?', 'À quelle heure te lèves-tu ?'], ['Ieri mi sono alzata tardi.', 'Hier, je me suis levée tard.']]);
r('svegliare', 'se réveiller', 'A che ora', {}, false, false,
  [['Mi sveglio presto.', 'Je me réveille tôt.'], ['A che ora ti svegli?', 'À quelle heure te réveilles-tu ?'], ['Si è svegliato tardi.', 'Il s\'est réveillé tard.']]);
r('lavare', 'se laver', 'Quando', {}, false, false,
  [['Mi lavo le mani.', 'Je me lave les mains.'], ['Quando ti lavi i capelli?', 'Quand te laves-tu les cheveux ?'], ['Si sono lavati.', 'Ils se sont lavés.']]);
r('sedere', 's\'asseoir', 'Dove', { pr: 'siedo siedi siede sediamo sedete siedono' }, true, false,
  [['Si sieda, prego.', 'Asseyez-vous, je vous en prie.'], ['Dove ti siedi?', 'Où t\'assieds-tu ?'], ['Ci siamo seduti in terrazza.', 'Nous nous sommes assis en terrasse.']]);
r('ricordare', 'se souvenir', 'Perché non', {}, false, true,
  [['Non mi ricordo.', 'Je ne m\'en souviens pas.'], ['Ti ricordi di me?', 'Tu te souviens de moi ?'], ['Mi ricordo benissimo quel giorno.', 'Je me souviens très bien de ce jour-là.']]);
r('sentire', 'se sentir', 'Come', {}, false, true,
  [['Mi sento molto meglio.', 'Je me sens beaucoup mieux.'], ['Come ti senti oggi?', 'Comment te sens-tu aujourd\'hui ?'], ['Non mi sento bene.', 'Je ne me sens pas bien.']]);
r('vestire', 's\'habiller', 'Come', {}, false, false,
  [['Mi vesto in fretta.', 'Je m\'habille vite.'], ['Come ti vesti per la festa?', 'Comment t\'habilles-tu pour la fête ?'], ['Si è vestita di blu.', 'Elle s\'est habillée en bleu.']]);
r('preoccupare', 's\'inquiéter', 'Perché', {}, false, false,
  [['Non si preoccupi.', 'Ne vous inquiétez pas.'], ['Perché ti preoccupi tanto?', 'Pourquoi t\'inquiètes-tu autant ?'], ['Mi preoccupo per mio figlio.', 'Je m\'inquiète pour mon fils.']]);
r('divertire', 's\'amuser', 'Come', {}, false, false,
  [['Ci siamo divertiti tantissimo!', 'On s\'est énormément amusés !'], ['Come vi divertite il fine settimana?', 'Comment vous amusez-vous le week-end ?'], ['Divertiti!', 'Amuse-toi bien !']]);

const REFL_TENSES = [
  { id: 'pron_pres', level: 'A1', refl: true, name: 'Pronominaux — présent (mi chiamo)', short: 'Pron. présent',
    forms: vb => sp(vb.pr).map((f, pi) => `${PRON[pi]} ${f}`),
    usage: 'Le pronom se place <b>avant</b> le verbe conjugué : <b>Mi chiamo</b> Anna. <b>Ci alziamo</b> presto. À la négative : <b>Non mi chiamo</b>…',
    formation: `<b>mi, ti, si, ci, vi, si</b> + verbe conjugué.`,
    tip: 'Comme en français, le pronom est devant le verbe conjugué : « mi chiamo » (je m\'appelle).',
    examples: [['Mi chiamo Claire.', 'Je m\'appelle Claire.'], ['Ci alziamo presto.', 'Nous nous levons tôt.'], ['Vi ricordate?', 'Vous vous en souvenez ?']],
    lessons: ['it_a1_1_2', 'it_a1_4_1'] },
  { id: 'pron_quest', level: 'A1', refl: true, name: 'Pronominaux — question (come ti chiami?)', short: 'Pron. question',
    forms: vb => sp(vb.pr).map((f, pi) => `${vb.q} ${PRON[pi]} ${f}?`),
    usage: 'Question avec un mot interrogatif : <b>Come ti chiami?</b> <b>A che ora si alza?</b> Le pronom reste devant le verbe.',
    formation: `<b>mot interrogatif + pronom + verbe ?</b> (come, dove, quando, perché, a che ora).`,
    tip: '« Perché » veut dire à la fois « pourquoi » et « parce que ».',
    examples: [['Come ti chiami?', 'Comment t\'appelles-tu ?'], ['A che ora vi alzate?', 'À quelle heure vous levez-vous ?'], ['Come si sente oggi?', 'Comment vous sentez-vous aujourd\'hui ?']],
    lessons: ['it_a1_1_2'] },
  { id: 'pron_pass', level: 'A2', refl: true, name: 'Pronominaux — passé (mi sono alzato/a)', short: 'Pron. passé',
    forms: vb => ESSERE.map((e, pi) => `${PRON[pi]} ${e} ${agree(vb.part, pi)}`),
    usage: 'Les pronominaux prennent toujours <b>essere</b> au passé, et le participe s\'accorde : <b>Mi sono alzata</b> tardi. <b>Ci siamo divertiti</b>.',
    formation: `pronom + <b>essere</b> + participe accordé (o / a / i / e).`,
    tip: 'Comme en français (« je me suis levée ») : auxiliaire être et accord.',
    examples: [['Ieri mi sono alzata tardi.', 'Hier, je me suis levée tard.'], ['Si è sentito male.', 'Il s\'est senti mal.'], ['Ci siamo divertiti molto.', 'Nous nous sommes beaucoup amusés.']],
    lessons: ['it_a2_3_2'] },
];
tenses.push(...REFL_TENSES);

// ── Forme « régulière » attendue par la règle (repère les irréguliers et propose la faute typique) ──
function ruleForm(vb, tid, pi) {
  const t = tenses.find(x => x.id === tid);
  const actual = t.forms(vb)[pi];
  if (vb.refl) {
    const b = { inf: vb.base };
    const pres = regular(b, 'presente')[pi];
    return { pron_pres: `${PRON[pi]} ${pres}`, pron_quest: `${vb.q} ${PRON[pi]} ${pres}?`, pron_pass: `${PRON[pi]} ${ESSERE[pi]} ${agree(regPart(b), pi)}` }[tid];
  }
  const regPr = regular(vb, 'presente');
  if (tid === 'presente') return regPr[pi];
  if (tid === 'congiuntivo') return regular(vb, 'congiuntivo')[pi];
  if (tid === 'imperfetto') return regular(vb, 'imperfetto')[pi];
  if (tid === 'futuro') return regFutStem(vb) + sp('ò ai à emo ete anno')[pi];
  if (tid === 'condizionale') return regFutStem(vb) + sp('ei esti ebbe emmo este ebbero')[pi];
  if (tid === 'passato') return passato(vb, regPart(vb))[pi];
  if (tid === 'progressivo') return `${STARE[pi]} ${regGer(vb)}`;
  if (tid === 'imperativo') { const cj = regular(vb, 'congiuntivo'); return [group(vb) === 'are' ? regPr[2] : regPr[1], cj[2], regPr[3], regPr[4]][pi]; }
  return actual;
}

window.CJ.it = {
  ruleForm,
  persons: P,
  personNote: '« Lei » (vous de politesse) se conjugue comme « lui / lei ». « voi » = vous (plusieurs personnes). Au passé avec « essere », « o/a » et « i/e » : écrivez la forme qui vous correspond.',
  verbs, tenses, irregulars: null,
  inputHint: 'Écrivez seulement la forme du verbe (ex. « facciamo », « sono andata »). Attention aux accents (è, può, farò).',
  pronounsToStrip: ['io', 'tu', 'lui', 'lei', 'Lei', 'noi', 'voi', 'loro'],
};
})();
