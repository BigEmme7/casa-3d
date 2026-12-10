# Casa 3D

Modello 3D navigabile della casa (garage, zona giorno, zona notte). In vista dall'alto ogni zona si può nascondere o mostrare separatamente.
L'accesso è protetto: `index.html` contiene il modello **cifrato** (AES-256-GCM, chiave derivata con PBKDF2 da identificativo e password) e si sblocca solo con le credenziali corrette.

La zona giorno include una parete TV in gres con LED, rampe scala (6 gradini in salita e 7 in discesa), controsoffitti LED in cucina e ingresso, un lampadario a sospensione in cucina e battiscopa scuri da 8 cm con striscia LED e luce calda radente lungo tutto il perimetro della zona giorno.

In tutta la casa (zona giorno, zona notte, taverna e gradini delle scale) il pavimento è un parquet in legno scuro dai toni caldi; le pareti interne, compreso il lato interno dei muri perimetrali, hanno un intonaco spatolato color sabbia calda. La zona auto del garage e i terrazzi mantengono le finiture esterne.

In modalità camminata, la barra semitrasparente **Visuale** regola il campo visivo (40–110°), da vicino a grandangolo, senza spostare la telecamera. Su desktop funziona anche la rotella del mouse (indietro per ampliare la vista). Su telefono il trascinamento resta dedicato alla direzione dello sguardo: il pinch non modifica più la visuale in camminata. Il campo visivo scelto viene mantenuto tornando dalla vista dall'alto, che conserva i suoi comandi di zoom.

Due piccoli pulsanti circolari con un occhio, **Visuale** e **Mappa**, permettono di nascondere o mostrare separatamente la barra grandangolo e la minimappa. L'occhio barrato indica un elemento nascosto. Le scelte vengono mantenute passando da una modalità all'altra, senza cambiare il campo visivo; il comando della barra è disponibile solo in camminata.

Per rigenerare la pagina cifrata da `casa3d.html`:
`CASA_ID=... CASA_PASS=... node encrypt.mjs casa3d.html index.html`
