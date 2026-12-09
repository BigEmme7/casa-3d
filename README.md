# Casa 3D

Modello 3D navigabile della casa (garage, zona giorno, zona notte). In vista dall'alto ogni zona si può nascondere o mostrare separatamente.
L'accesso è protetto: `index.html` contiene il modello **cifrato** (AES-256-GCM, chiave derivata con PBKDF2 da identificativo e password) e si sblocca solo con le credenziali corrette.

Per rigenerare la pagina cifrata da `casa3d.html`:
`CASA_ID=... CASA_PASS=... node encrypt.mjs casa3d.html index.html`
