# Casa 3D

Modello 3D navigabile della casa (garage, zona giorno, zona notte). In vista dall'alto ogni zona si può nascondere o mostrare separatamente.
L'accesso è protetto: `index.html` contiene il modello **cifrato** (AES-256-GCM, chiave derivata con PBKDF2 da identificativo e password) e si sblocca solo con le credenziali corrette.

In modalità camminata, la barra semitrasparente **Visuale** regola il campo visivo (40–110°), da vicino a grandangolo, senza spostare la telecamera. Su desktop funziona anche la rotella del mouse (indietro per ampliare la vista). Su telefono il trascinamento resta dedicato alla direzione dello sguardo: il pinch non modifica più la visuale in camminata. Il campo visivo scelto viene mantenuto tornando dalla vista dall'alto, che conserva i suoi comandi di zoom.

Il pulsante **Nascondi mappa / Mostra mappa** controlla la visibilità della minimappa in entrambe le modalità; la scelta viene mantenuta passando da una modalità all'altra.

Per rigenerare la pagina cifrata da `casa3d.html`:
`CASA_ID=... CASA_PASS=... node encrypt.mjs casa3d.html index.html`
