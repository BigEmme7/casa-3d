# Casa 3D

Modello 3D navigabile della casa (garage, zona giorno, zona notte). In vista dall'alto ogni zona si può nascondere o mostrare separatamente.
L'accesso è protetto: `index.html` contiene il modello **cifrato** (AES-256-GCM, chiave derivata con PBKDF2 da identificativo e password) e si sblocca solo con le credenziali corrette.

La zona giorno include una parete TV in gres con LED, una rampa in salita di 6 gradini a sbalzo con un giardino zen illuminato nel sottoscala, completo di bonsai in vaso smaltato (i listelli si fermano sotto i gradini per lasciarlo a vista), una rampa di 4 gradini in discesa verso il garage con pianerottolo in piano davanti alle porte, controsoffitti LED in cucina e ingresso, un lampadario a sospensione in cucina e battiscopa scuri da 8 cm con striscia LED e luce calda radente lungo tutto il perimetro della zona giorno.

Il portone d'ingresso è una porta a bilico in noce con scanalature e maniglione in ottone, incorniciata da un portale antracite con LED: si apre da solo verso l'interno avvicinandosi in camminata. Sopra l'ingresso c'è una pensilina moderna a L rovesciata, rivestita in gres marrone scuro per staccare dal bianco della casa: una lastra a sbalzo copre la scalinata e una lama verticale scende a terra sul lato sud, con LED e faretti sul soffitto. Nella zona notte tutte le porte (battenti, scorrevoli e portefinestre del balcone) arrivano a tutta altezza, fino al soffitto. Tra la camera e la cabina armadio c'è una grande porta scorrevole in vetro a specchio, senza telaio e con binario a scomparsa nel soffitto: da chiusa nasconde la cabina e riflette la camera, e le due ante si aprono da sole avvicinandosi.

In garage, accanto all'auto, è parcheggiata una Ducati Multistrada V2S rossa e nera con borse laterali, bauletto e parabrezza, appoggiata sul cavalletto laterale con il manubrio girato.

Il pulsante "🎄 Addobbi natalizi" (o il tasto X) accende e spegne gli addobbi di Natale, che di default sono spenti. In soggiorno, nell'angolo sud-est accanto alla vetrata e al tavolo da pranzo, compare un abete decorato con lucine intermittenti, palline, ghirlande di perline e stella dorata, con i regali sotto. Durante le feste l'albero prende il posto della pianta in vaso. Sul tavolo da pranzo c'è un centrotavola di rametti, bacche e pigne con tre candele accese, sulla lama della pensilina d'ingresso c'è una ghirlanda con fiocco rosso e lungo i bordi della pensilina e del soffitto del terrazzo ci sono catene di lucine. Di notte gli addobbi illuminano l'ambiente con una luce calda.

Il balcone nord della zona notte, sopra i posti auto, è a sbalzo: sotto non c'è garage, il muro nord del garage è arretrato e la pavimentazione del parcheggio prosegue sotto il balcone. Il tavolo da pranzo ha il piano sottile in gres scuro venato, lo stesso del top della cucina a isola, con angoli arrotondati su un telaio in bronzo e una base ovale scanalata in bronzo, circondato da sedie in bouclé grigio chiaro con schienale avvolgente e anello in tubo di bronzo che prosegue nelle gambe. All'isola ci sono due sgabelli alti in bouclé avorio con braccioli bassi, schienale a tulipano e gambe affusolate in bronzo con poggiapiedi. Il divano angolare del soggiorno riprende lo stile delle sedie: bouclé grigio chiaro, forme arrotondate e avvolgenti, cuscini morbidi con due cuscini in velluto cammello, gambe corte e un tubo in bronzo che gira attorno a schienale e braccioli e scende nelle gambe alle estremità. Sul divano sono seduti un dalmata e, accanto, una bambina con i capelli ricci, la maglia bianca con le maniche rosa, i jeans risvoltati e le sneakers. Davanti alla consolle TV c'è la cuccia del dalmata, color cuoio, con cuscino, osso e ciotola.

Nel giardino a est, a destra del terrazzo, un sentiero di pietre porta a un salotto all'aperto su ghiaia con braciere in corten (fiamme animate, luce calda di notte) e tre poltrone in teak; completano l'area un acero giapponese rosso, un'aiuola di lavanda lungo il terrazzo, graminacee lungo la recinzione e paletti luminosi.

In tutta la casa (zona giorno, zona notte, taverna e gradini delle scale) il pavimento è in gres scuro dai toni caldi in lastre di grande formato 160×320 cm, posato anche sui terrazzi; il pulsante **Pavimento chiaro/scuro** (o il tasto P) lo cambia in un gres chiaro caldo e viceversa; le pareti interne, compreso il lato interno dei muri perimetrali, hanno un intonaco spatolato color sabbia calda; il pulsante **Muri chiari/sabbia** (o il tasto M) lo cambia in un bianco caldo e viceversa, così si possono combinare liberamente pavimento e muri chiari o scuri. La zona auto del garage mantiene il pavimento in cemento.

In modalità camminata, la barra semitrasparente **Visuale** regola il campo visivo (40–110°), da vicino a grandangolo, senza spostare la telecamera. Su desktop funziona anche la rotella del mouse (indietro per ampliare la vista). Su telefono il trascinamento resta dedicato alla direzione dello sguardo: il pinch non modifica più la visuale in camminata. Il campo visivo scelto viene mantenuto tornando dalla vista dall'alto, che conserva i suoi comandi di zoom.

In alto a sinistra restano sempre visibili solo il pulsante **Notte/Giorno** e il menu a tendina **☰ Opzioni**, che raccoglie i comandi Mostra/Nascondi tetto, Pavimento chiaro/scuro, Muri chiari/sabbia e Addobbi natalizi. Il menu si chiude cliccando di nuovo su Opzioni, cliccando fuori o premendo Esc; i tasti rapidi T, P, M e X funzionano anche a menu chiuso. In alto a destra resta il pulsante **Cammina/Vista dall'alto**.

Due piccoli pulsanti circolari con un occhio, **Visuale** e **Mappa**, permettono di nascondere o mostrare separatamente la barra grandangolo e la minimappa. L'occhio barrato indica un elemento nascosto. Le scelte vengono mantenute passando da una modalità all'altra, senza cambiare il campo visivo; il comando della barra è disponibile solo in camminata.

Per ottenere il sorgente in chiaro `casa3d.html` (escluso da git):
`CASA_ID=... CASA_PASS=... node decrypt.mjs index.html casa3d.html`

Per rigenerare la pagina cifrata da `casa3d.html`:
`CASA_ID=... CASA_PASS=... node encrypt.mjs casa3d.html index.html`

`INDICE.md` contiene la mappa del codice di `casa3d.html` per modificarlo rapidamente.
