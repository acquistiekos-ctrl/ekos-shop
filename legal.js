// Pagine informative e legali del shop (bozza da far verificare da un professionista prima del lancio).
const CO = 'Ekos S.r.l.';
const SEDE = 'SS 115 Gela-Vittoria km 266, 93012 Gela (CL)';
const ID = `${CO}, con sede in ${SEDE}, P. IVA 01357720851, PEC <a href="mailto:societaekos@pec.it">societaekos@pec.it</a>, email <a href="mailto:info@ekoscoatings.it">info@ekoscoatings.it</a>, telefono <a href="tel:+393792208055">+39 379 220 8055</a>`;
const UPD = '<p class="upd">Ultimo aggiornamento: dicembre 2026</p>';

window.LEGAL = {
  condizioni: { t: 'Condizioni generali di vendita', h: `
<h2>1. Venditore</h2>
<p>I prodotti sono venduti da ${ID} (di seguito "EKOS Coatings" o "il Venditore") attraverso il sito shop.ekoscoatings.it.</p>
<h2>2. Ambito di applicazione</h2>
<p>Le presenti condizioni regolano la vendita a distanza dei prodotti presenti nel catalogo online. Inviando l'ordine il cliente dichiara di averle lette e accettate. Le spedizioni sono effettuate in Italia.</p>
<h2>3. Prezzi</h2>
<p>Tutti i prezzi indicati sono espressi in euro e comprendono l'IVA. Le spese di spedizione, quando dovute, sono indicate nel carrello e al momento dell'ordine, prima della conferma. Il totale dell'ordine comprende sempre tutte le voci.</p>
<h2>4. Ordine e conclusione del contratto</h2>
<p>Il cliente seleziona i prodotti, inserisce i dati di spedizione e di fatturazione e sceglie il metodo di pagamento. Il contratto si conclude con l'invio dell'ordine; il cliente riceve un'email di conferma all'indirizzo indicato, con il riepilogo dell'ordine. Il Venditore può non accettare ordini in caso di indisponibilità dei prodotti o di dati incompleti o non corretti, informando il cliente e rimborsando eventuali somme già pagate.</p>
<h2>5. Pagamenti</h2>
<p>Il pagamento può essere effettuato con carta, Apple Pay, Google Pay, Revolut Pay, Klarna e Satispay tramite il servizio di pagamento Stripe, oppure con bonifico bancario. I dati della carta sono trattati direttamente da Stripe e non sono conservati dal Venditore. In caso di bonifico, i dati bancari sono indicati al termine dell'ordine e nell'email di conferma, con la causale "Ordine n. …"; l'ordine viene evaso dopo l'accredito della somma.</p>
<h2>6. Spedizione e consegna</h2>
<p>I prodotti sono spediti all'indirizzo indicato dal cliente tramite corriere. Salvo diverso accordo, la consegna avviene entro 30 giorni dalla conclusione del contratto. Alla consegna il cliente deve verificare che l'imballo sia integro e che il numero dei colli corrisponda; eventuali danni o ammanchi vanno segnalati al corriere con riserva scritta sul documento di consegna e comunicati al Venditore entro 8 giorni.</p>
<h2>7. Diritto di recesso (consumatori)</h2>
<p>Il consumatore ha diritto di recedere dal contratto entro 14 giorni dal ricevimento dei prodotti, senza indicare il motivo. Modalità, esclusioni e rimborsi sono descritti nella pagina <a href="#/info/recesso">Recesso e resi</a>.</p>
<h2>8. Garanzia legale di conformità</h2>
<p>Ai consumatori si applica la garanzia legale di conformità di 24 mesi prevista dal Codice del consumo (D.Lgs. 206/2005, artt. 128 e seguenti). In caso di difetti di conformità il cliente può contattare il Venditore all'indirizzo info@ekoscoatings.it, descrivendo il problema e allegando, se possibile, fotografie e il numero d'ordine.</p>
<h2>9. Acquisti per uso professionale</h2>
<p>Gli acquisti effettuati con partita IVA per l'esercizio di un'attività professionale non sono soggetti alle norme a tutela dei consumatori, compreso il diritto di recesso. Per la fattura elettronica il cliente può indicare partita IVA, codice destinatario o PEC nel proprio account o nelle note dell'ordine.</p>
<h2>10. Uso dei prodotti e informazioni tecniche</h2>
<p>I prodotti sono destinati a un uso professionale o di bricolage secondo le schede tecniche e le istruzioni del produttore. Le informazioni riportate sul sito hanno valore indicativo; i risultati dipendono dal supporto, dalle condizioni di posa e dal rispetto delle istruzioni. Per assistenza tecnica: +39 379 220 8055.</p>
<h2>11. Legge applicabile e foro competente</h2>
<p>Il contratto è regolato dalla legge italiana. Per le controversie con i consumatori è competente il foro del luogo di residenza o di domicilio del consumatore; in tutti gli altri casi il foro competente è quello di Gela.</p>
<h2>12. Contatti</h2>
<p>Per informazioni, reclami e assistenza: <a href="mailto:info@ekoscoatings.it">info@ekoscoatings.it</a>, +39 379 220 8055.</p>${UPD}` },

  recesso: { t: 'Recesso e resi', h: `
<h2>Diritto di recesso</h2>
<p>Se acquisti come consumatore puoi recedere dal contratto entro <b>14 giorni</b> dal giorno in cui ricevi i prodotti (o l'ultimo di essi, se l'ordine è consegnato in più spedizioni), senza dover indicare il motivo.</p>
<h2>Come esercitarlo</h2>
<p><a class="btn" href="#/recesso">Recedi dal contratto qui</a></p>
<p>Scrivi a <a href="mailto:info@ekoscoatings.it">info@ekoscoatings.it</a> (oppure alla PEC <a href="mailto:societaekos@pec.it">societaekos@pec.it</a>) indicando numero d'ordine, prodotti e la tua volontà di recedere. Puoi usare il modulo qui sotto, ma non è obbligatorio.</p>
<h2>Restituzione dei prodotti</h2>
<p>Dopo la comunicazione, restituisci i prodotti entro 14 giorni all'indirizzo che ti indicheremo, ben imballati, integri, nelle confezioni originali. Le spese di restituzione sono a carico del cliente. Il cliente risponde della diminuzione di valore dei prodotti dovuta a una manipolazione diversa da quella necessaria per verificarne natura e funzionamento.</p>
<h2>Rimborso</h2>
<p>Rimborsiamo tutti i pagamenti ricevuti, comprese le spese di spedizione standard, entro 14 giorni dal giorno in cui riceviamo la tua comunicazione di recesso. Il rimborso può essere sospeso fino al ricevimento dei prodotti o alla prova della spedizione. Utilizziamo lo stesso mezzo di pagamento dell'ordine (per i bonifici, l'IBAN che ci comunichi).</p>
<h2>Prodotti esclusi dal recesso</h2>
<ul><li>Prodotti confezionati su misura o chiaramente personalizzati (ad esempio tinte e colori preparati su richiesta specifica del cliente).</li>
<li>Prodotti sigillati che non si prestano a essere restituiti per motivi igienici o di protezione della salute, se aperti dopo la consegna.</li>
<li>Prodotti già miscelati, catalizzati o utilizzati.</li></ul>
<h2>Modulo di recesso</h2>
<p>All'attenzione di ${CO}, ${SEDE}, info@ekoscoatings.it:</p>
<p>Con la presente comunico di recedere dal contratto di vendita dei seguenti beni: [prodotti] — ordinati il [data] / ricevuti il [data] — Ordine n. [numero] — Nome e cognome: [nome] — Indirizzo: [indirizzo] — Data: [data].</p>
<h2>Prodotti difettosi o danneggiati</h2>
<p>Se un prodotto arriva danneggiato o non conforme, scrivici entro 8 giorni dalla consegna con numero d'ordine e fotografie: troveremo insieme la soluzione. Resta ferma la garanzia legale di conformità (vedi <a href="#/info/condizioni">Condizioni di vendita</a>).</p>${UPD}` },

  privacy: { t: 'Informativa sulla privacy', h: `
<h2>Titolare del trattamento</h2>
<p>${ID}. Per qualsiasi richiesta sui tuoi dati scrivi a <a href="mailto:info@ekoscoatings.it">info@ekoscoatings.it</a>.</p>
<h2>Quali dati trattiamo</h2>
<ul><li>Dati di account: email, nome o ragione sociale, telefono, indirizzo, partita IVA e codice destinatario (se li inserisci).</li>
<li>Dati degli ordini: prodotti acquistati, importi, indirizzi di spedizione e di fatturazione, note.</li>
<li>Dati di pagamento: gestiti direttamente da Stripe; non conserviamo i numeri delle carte. Per i bonifici conserviamo gli estremi dell'ordine e della causale.</li>
<li>Comunicazioni: le email che ci invii e quelle di servizio che ti inviamo (conferma registrazione, conferma ordine).</li>
<li>Candidature come distributore o rivenditore: dati inseriti nel modulo di ekoscoatings.it (ragione sociale, partita IVA, referente, email, telefono, località, tipologia e informazioni commerciali sull'attività).</li>
<li>Dati di navigazione del sito ekoscoatings.it, solo se accetti i cookie di statistica: pagine visitate, durata, tipo di dispositivo e provenienza in forma aggregata, tramite Google Analytics (vedi sezione Cookie).</li></ul>
<h2>Perché li trattiamo e su quale base</h2>
<ul><li><b>Gestire la registrazione, gli ordini, i pagamenti, le spedizioni e l'assistenza</b> — esecuzione del contratto o di misure precontrattuali (art. 6.1.b GDPR).</li>
<li><b>Adempiere agli obblighi fiscali, contabili e di legge</b> (fatturazione, conservazione dei documenti) — obbligo legale (art. 6.1.c).</li>
<li><b>Sicurezza del sito e prevenzione di frodi o abusi</b> — legittimo interesse (art. 6.1.f).</li>
<li><b>Valutare le candidature come distributore o rivenditore e rispondere alle richieste inviate dal modulo</b> — misure precontrattuali su richiesta dell'interessato (art. 6.1.b). I dati sono conservati per il tempo necessario alla valutazione e, se non nasce un rapporto commerciale, per al massimo 24 mesi.</li>
<li><b>Statistiche di utilizzo del sito ekoscoatings.it</b> (Google Analytics tramite Google Tag Manager) — consenso (art. 6.1.a), prestato dal banner cookie e revocabile in ogni momento dal link "Preferenze cookie" nel piè di pagina.</li>
<li><b>Comunicazioni commerciali:</b> non le inviamo senza il tuo consenso specifico (art. 6.1.a), che puoi revocare in ogni momento. Nel modulo distributori la casella è facoltativa.</li></ul>
<h2>A chi comunichiamo i dati</h2>
<p>Ai fornitori che ci aiutano a erogare il servizio, in qualità di responsabili del trattamento: Stripe (pagamenti), Resend (invio delle email di servizio e delle notifiche delle candidature), Supabase (database e autenticazione), Google (statistiche del sito, solo con il tuo consenso), i corrieri per le consegne, i consulenti fiscali e contabili. Alcuni di questi fornitori possono trattare i dati anche fuori dallo Spazio Economico Europeo, con le garanzie previste dal GDPR (decisioni di adeguatezza o clausole contrattuali standard). I dati non sono venduti a terzi.</p>
<h2>Per quanto tempo li conserviamo</h2>
<p>I dati degli ordini e della fatturazione per 10 anni, come previsto dalla normativa fiscale e civilistica. I dati dell'account fino a quando non chiedi la cancellazione, salvi gli obblighi di conservazione di legge.</p>
<h2>I tuoi diritti</h2>
<p>Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità dei dati e opporti al trattamento (artt. 15–22 GDPR) scrivendo a info@ekoscoatings.it. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>).</p>
<h2>Carattere dei dati richiesti</h2>
<p>Per concludere un ordine alcuni dati sono necessari (contatto, indirizzo, fatturazione): senza di essi non possiamo eseguire il contratto.</p>${UPD}` },

  cookie: { t: 'Cookie e archiviazione locale', h: `
<h2>Cosa usa questo sito</h2>
<p>Il sito utilizza solo strumenti <b>tecnici</b>, necessari al funzionamento del servizio richiesto:</p>
<ul><li><b>Carrello:</b> i prodotti scelti sono salvati nel tuo browser (archiviazione locale), così non vanno persi se cambi pagina.</li>
<li><b>Accesso all'account:</b> la sessione di accesso è mantenuta nel browser dopo il login.</li>
<li><b>Pagamento:</b> quando paghi con carta o altri metodi sei portato sulla pagina sicura di Stripe, che può usare propri cookie tecnici e antifrode.</li></ul>
<h2>Cosa non usiamo</h2>
<p>Su questo sito (shop.ekoscoatings.it) non utilizziamo cookie di profilazione, di marketing o di analisi statistica. Per questo motivo qui non è richiesto un banner di consenso.</p>
<h2>Il sito vetrina ekoscoatings.it</h2>
<p>Sul sito vetrina <a href="https://ekoscoatings.it/" target="_blank" rel="noopener">ekoscoatings.it</a> usiamo Google Analytics, tramite Google Tag Manager, per statistiche aggregate sull'uso del sito. Questi strumenti sono attivati <b>solo se premi "Accetta"</b> nel banner cookie; se rifiuti, non viene caricato nessuno strumento di statistica. La scelta è salvata nel tuo browser e puoi modificarla in ogni momento dal link "Preferenze cookie" nel piè di pagina. Google può trattare i dati anche fuori dallo Spazio Economico Europeo, con le garanzie previste dal GDPR. Per ulteriori informazioni vedi l'<a href="#/info/privacy">informativa sulla privacy</a>.</p>
<h2>Font</h2>
<p>Il sito carica il carattere tipografico Montserrat dal servizio Google Fonts: nella richiesta, Google riceve il tuo indirizzo IP.</p>
<h2>Come cancellare i dati salvati</h2>
<p>Puoi cancellare i dati del sito dalle impostazioni del tuo browser. Svuotando i dati del sito, il carrello e la sessione di accesso vengono azzerati.</p>
<p>Per altre informazioni consulta l'<a href="#/info/privacy">informativa sulla privacy</a>.</p>${UPD}` },
};
