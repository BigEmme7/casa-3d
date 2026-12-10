# Istruzioni per Copilot

- Il modello è cifrato in `index.html`. Prima di modificarlo leggere `INDICE.md` (flusso decifra → modifica `casa3d.html` → ricifra e mappa degli ancoraggi nel codice minificato).
- Le credenziali vanno passate solo come variabili d'ambiente `CASA_ID`/`CASA_PASS`: non scriverle mai in file, commit o messaggi.
- Non committare `casa3d.html` (in chiaro, è in `.gitignore`).
- Quando si aggiungono o spostano sezioni/helper, aggiornare `INDICE.md`; quando cambia una funzionalità descritta, aggiornare `README.md`.
