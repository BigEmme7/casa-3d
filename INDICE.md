# Indice del codice (mappa per modifiche rapide)

Mappa di `casa3d.html` (sorgente in chiaro del modello, **non versionato**). I nomi sono quelli del bundle minificato: per spostarsi usare gli **ancoraggi** (stringhe univoche da cercare), non i numeri di riga, che cambiano a ogni modifica.

## Flusso di lavoro

```sh
export CASA_ID=... CASA_PASS=...               # credenziali: mai nel repo
node decrypt.mjs index.html casa3d.html        # 1. decifra
# 2. modifica casa3d.html (vedi ancoraggi sotto)
node encrypt.mjs casa3d.html index.html        # 3. ricifra (salt/iv nuovi: index.html cambia tutto)
node decrypt.mjs index.html /tmp/check.html && cmp casa3d.html /tmp/check.html   # 4. verifica
```

`casa3d.html` è in `.gitignore`: si committa solo `index.html`. Aggiornare `README.md` quando cambia una funzionalità descritta lì.

Per leggere comodamente il codice dell'app (solo lettura, le modifiche vanno fatte su `casa3d.html`):

```sh
{ sed -n '3725p' casa3d.html | grep -o 'var mx=rf(.*'; sed -n '3726,4041p' casa3d.html; } > /tmp/app.js
npx --yes prettier@3 --parser babel /tmp/app.js > /tmp/app.pretty.js
```

## Struttura del file

| Parte | Dove | Ancoraggio |
|---|---|---|
| CSS dell'interfaccia | righe ~4–30 | `<style>` |
| HTML UI (overlay, pulsanti, joystick, minimappa, barra Visuale, occhi) | righe ~31–43 | `<div id="overlay"` |
| Three.js minificato (non toccare) | riga 44 → metà riga ~3725 | `<script type="module">` |
| **Codice dell'app** | da metà riga ~3725 a fine script | `var mx=rf(` |
| API di debug `window.__casa` (player, setMode, setLayers, setNight, setRoof, setChristmas, collides, floorAt, roomAt, camera, orbit, solids) | fine script | `window.__casa` |

Le righe lunghissime ~3725 e ~3815 contengono gran parte dell'app minificata; le funzioni aggiunte a mano (`drawGres`, `worldUv`, `wallBoxes`, `buildZenGarden`, `buildFrontDoor`, `buildEntranceCanopy`, `setFloorTone`, `drawPlaster`, `setWallTone`, `buildEastGarden`, `buildBoucleSofa`, `buildDalmatian`, `buildToddler`, `buildDogBed`, `buildMultistrada`, `buildChristmas`, `setChristmas`, `updateChristmas`, `buildDiningTable`, `getSeatMats`, `buildDiningChair`, `buildIslandStool`, `buildWardrobeMirror`, `addSkirting`, `addLedCove`, `updateEyeButton`, `setWalkFov`, ...) sono invece leggibili, una per riga.

## Convenzioni geometriche

- Unità: metri. `x` e `z` in pianta, `y` verticale. Le coordinate `y` degli helper sono **relative al livello corrente**.
- Livelli (`var se=2,ye=`): `ye` quota garage/taverna, `0` zona giorno, `se` zona notte; `Lt` altezza zona giorno, `_e` altezza zona notte, `Uu` altezza garage, `Kt` (= `$`) quota del terreno esterno.
- Gruppi per livello `var ni={` (`garage`, `ground`, `night`, `stairs`) con offset/altezze in `J_`. `Ar("garage"|"ground"|"night"|"stairs")` imposta il livello corrente `ae` su cui lavorano gli helper.
- `Rr` = solidi per collisioni, `Nu` = quote calpestabili, `interiorFloors` = pavimenti interni (per intonaco dei muri perimetrali), `$i` = elementi a soffitto (nascosti in vista dall'alto), `ku` = luci esterne notturne.

## Materiali e texture

| Ancoraggio | Contenuto |
|---|---|
| `function Bn(` | `Bn(w,h,draw,repX,repY)` texture da canvas |
| `j=(i,t={})=>` (dentro `S={wall:`) | `j(colore, opzioni)` → MeshStandardMaterial; `Zi(c1,c2,n)` texture a scacchi |
| `S={wall:` / `Object.assign(S,{` | materiali interni `S.*` (legni, tessuti, metallo, `S.led`, `S.oak`, `S.slatBack`, ...) |
| `var gresTones=` / `function drawGres(` / `S.floorAll=` | palette gres (`dark`, `light`, `brown`) e gres 160×320 per pavimenti (`uvUnit` 3.2), `S.terrace`, `gresPlainMap` |
| `var gresFloorMats=` / `function setFloorTone(` | pavimento chiaro/scuro: `sn` e `stairGres` registrano i materiali gres, le texture chiare sono create al primo uso (pulsante `#floorBtn`, tasto P) |
| `var plasterTones=` / `function setWallTone(` | muri chiari/sabbia: `drawPlaster` disegna l'intonaco di `S.wall` (unico materiale condiviso dei muri interni) con la palette `sand` o `light`; la texture chiara è creata al primo uso (pulsante `#wallBtn`, tasto M) |
| `S.wall=` | intonaco spatolato sabbia (`uvUnit` 1.6) |
| `S.darkOak=` | altri materiali: `darkOak`, `taupe`, `darkStone`, `walnut`, `burgundy`, `copper`, `vitrine` |
| `ct={wall:` | materiali del sito esterno (asfalto, marciapiede, pavimentazione, luci, alberi) |
| `var an={` | materiali facciate/tetto (pietra, ghiaia, fotovoltaico `an.pv`, ...) |
| `var tvGresMap` | gres e LED della parete TV |

## Helper di costruzione (interni)

| Firma | Cosa fa |
|---|---|
| `N(x1,z1,x2,z2,y1,y2,mat,solido?)` | parallelepipedo; `solido` aggiunge collisione |
| `re(x,z,rTop,y1,y2,mat,seg=24,rBot=rTop)` | cilindro |
| `fe(x1,z1,x2,z2,y1=0,y2=1)` | solo collisione |
| `Hs(x,z,gradi)` → gruppo con `.lb(x,y,z,w,h,d,mat)` | oggetto ruotato (sedie, sanitari) |
| `ue(asse,at,da,a,spess,aperture=[],mat=S.wall,H)` | muro lungo `asse` ("x": muro lungo x a z=`at`) con aperture |
| aperture (`var zs=`) | `zs(a,b,verso,cerniera)` porta, `on(a,b,davanzale,top)` finestra, `Cr(a,b)` porta-finestra, `wr(a,b,lato)` scorrevole a scomparsa, `$_(a,b,top)` varco; altezza diversa da 2.2 con `{...zs(a,b),top:h}` |
| `sn(x1,z1,x2,z2,mat,uv)` | pavimento (registra `interiorFloors`) |
| `qe(x1,z1,x2,z2,y \| (x,z)=>y)` | quota calpestabile per camminata/scale |
| `ve(x1,z1,x2,z2,y1,y2)` | striscia LED (emissiva, senza ombre) |
| `Ji(asse,at,da,a,y1,y2,dir,{pitch,w,d,ledTop,ledBottom})` | parete a listelli in rovere con LED |
| `Ou(x1,z1,x2,z2,"x1"\|"x2",mat,{slatZ,stands})` | letto con testiera a listelli e comodini |
| `Ql(x1,z1,x2,z2,h,asse,dir)` | armadio |
| `Fu(...)` tavolo · `Mi(x,z,gradi)` sedia · `Bu(x,z,gradi)` poltrona | arredi |
| `ks(x,z,gradi,bidet?)` · `tc(...)` mobile lavabo · `ec(...)` specchio retroilluminato · `nc(...,lati[])` doccia | bagno |
| `Ki(x,z,scala,y)` | pianta in vaso |
| `tn(x,z,y,intensità,distanza)` | faretto a soffitto + PointLight |
| `wallBoxes` / `buildPerimeterWalls()` | muri perimetrali con intonaco interno, costruiti alla fine (`buildPerimeterWalls();`) |
| `worldUv(` | UV in coordinate mondo per materiali con `userData.uvUnit` |

## Sito esterno, facciate e tetto (prima degli interni)

| Ancoraggio | Contenuto |
|---|---|
| `var Mn=[` | poligono del lotto; `ea(poligono,x,z)` punto-in-poligono |
| `function Ft(` / `function K_(` | geometrie del sito raggruppate per materiale, svuotate con `K_();` |
| `function bi(` | superficie piana da poligono (vialetti, parcheggio) |
| `function Si(` | lampioncini da giardino (accesi di notte) |
| `var ra=[` | recinzione e cancelli (`kind:"ped"`/`"drive"`) |
| `function aa(` | builder unito con `.add/.box/.done` per facciate e tetto |
| `var ex=[` / `Fs=aa(ti)` | sagome tetto, gronde, pannelli fotovoltaici (`ti` = gruppo tetto) |
| `function Gs(` / `function Vs(` | rivestimenti di facciata in pietra / listelli; `ji`, `Dr`, `Ws` = facciate garage, notte, giorno |
| `function la(` | applique esterne |
| `var fn={` | gazebo |
| `var oc=[` | parcheggio |
| `function Xu(` | automobili |

## Interni per zona (in ordine nel file)

| Ancoraggio | Zona |
|---|---|
| `buildEastGarden();K_();` | giardino est (subito prima del flush `K_()`), poi rampa carrabile esterna verso il garage |
| `var Nr=` → `Ar("garage")` | **Garage e taverna**: pavimenti, muri, scaffali, moto (`buildMultistrada`), porta garage, tavernetta, lavanderia, dispensa, bagno ospiti; il muro nord del garage è arretrato sotto il balcone nord a sbalzo (muro, pavimento, banco da lavoro, rivestimento `Gs(ji,...)` e pavimentazione del parcheggio `oc` vanno modificati insieme) |
| `Ar("stairs")` | **Scale**: 6 gradini a sbalzo in salita (`stairGres`), 4 in discesa verso il garage, montanti, parapetto, `buildZenGarden()` |
| `function buildZenGarden(` | giardino zen nel sottoscala, con bonsai |
| `function buildFrontDoor(` / `function updateFrontDoor(` | portone a bilico con portale (chiamato subito dopo il muro d'ingresso), apertura animata e collisione aggiornata |
| `function buildEntranceCanopy(` | pensilina a L rovesciata in gres marrone sopra l'ingresso (chiamata dopo `buildFrontDoor()`), lama a terra sul lato sud con collisione, LED e faretti |
| `function buildEastGarden(` / `function updateEastGarden(` | giardino est: sentiero, braciere animato, poltrone, acero, lavanda, graminacee |
| `Ar("ground");N(-.1,7.85` | **Zona giorno**: solai, pavimenti, muri esterni, terrazzo coperto |
| `function addSkirting(` | battiscopa scuri con LED radente (chiamate subito dopo) |
| `function addLedCove(` | controsoffitti LED cucina/ingresso |
| `var pendantMetal` | lampadario a sospensione cucina (`kitchenPendantGlow`) |
| `var tvGresMap` | parete TV in gres con LED, divano `buildBoucleSofa()`, tavolino, tavolo da pranzo; dopo i pouf `buildDalmatian(...)`, `buildToddler(...)` e `buildDogBed(...)`, poi `buildDiningTable(...)` e le sedie `buildDiningChair(x,z,gradi)`; gli sgabelli dell'isola sono `buildIslandStool(3.74,z,90)` |
| `function buildDiningTable(` | tavolo da pranzo: piano sottile in gres `S.darkStone` (come il top dell'isola) con angoli arrotondati, telaio in bronzo, base ovale scanalata in bronzo |
| `function getSeatMats(` | sedute: materiali bouclé (avorio/grigio) e bronzo in cache, helper `cushionGeo`, `shellGeo`, `seatRod`; poi `buildDiningChair(x,z,gradi)` (sedia pranzo con anello in bronzo) e `buildIslandStool(x,z,gradi)` (sgabello isola con poggiapiedi); fronte locale −z |
| `function roundSlabGeo(` / `function seatTube(` / `function buildBoucleSofa(` | lastra arrotondata da poligono in pianta, tubo piegato con curve raccordate; divano angolare in bouclé grigio (stile sedie) con tubo e gambe in bronzo e cuscini in velluto cammello |
| `function buildDalmatian(` / `function buildToddler(` / `function buildDogBed(` | dalmata seduto sul divano (macchie generate nella funzione), bambina seduta accanto (maglia a raglan con texture, jeans, capelli ricci) e cuccia con ciotola davanti alla consolle TV; fronte locale −z, `y` = piano della seduta |
| `function buildMultistrada(` | Ducati Multistrada V2S rossa e nera nel garage accanto all'auto (chiamata `buildMultistrada(2.6,6.2,0)` dopo i bidoni `fe(.27,6.9,1.5,7.5);`): borse laterali, bauletto, parabrezza, inclinata sul cavalletto laterale con lo sterzo girato (gruppo `steer` attorno all'asse di sterzo inclinato); fronte locale +x, sinistra −z |
| `var xmas;` / `function buildChristmas(` / `setChristmas(` / `updateChristmas(` | addobbi natalizi (subito dopo `buildDogBed`, chiamata `buildChristmas();` dopo `buildDiningChair(8.95,11.7,90);`): albero in soggiorno a (9.2, 12.8) con regali, centrotavola con candele, ghirlanda sulla pensilina, lucine su pensilina e terrazzo; `setChristmas(on)` mostra/nasconde il gruppo, nasconde la pianta `Ki(9.45,12.95,1.1)`, attiva il solido di collisione e la PointLight (fuori dal gruppo, solo intensità). Pulsante `#xmasBtn`/tasto X, spento di default |
| `var sx=` | parete a listelli con anta animata tra ingresso e cucina; listelli in `S.honeyOak` (rovere miele, definito subito prima di `var sx=`), telaio `S.black` |
| `Ds=(` | parete in noce d'ingresso con specchio (riflesso CubeCamera) |
| `Ar("night")` | **Zona notte**: camere, bagni, cabina armadio, studio, balcone; porte a tutta altezza con `{...zs(...),top:_e}`; il varco camera 2 / cabina armadio chiama `buildWardrobeMirror(...)` |
| `function buildWardrobeMirror(` / `updateWardrobeMirror(` / `renderWardrobeMirror(` | porta scorrevole a specchio della cabina armadio: due ante in vetro specchiato a tutta altezza con binario a scomparsa nel soffitto, apertura automatica con collisione aggiornata, riflesso planare (camera specchiata + piano di clipping obliquo) renderizzato in `ju` prima di `nn.render` solo quando lo specchio è inquadrato |
| `buildPerimeterWalls();` | fine geometria |

## Luci, logica e interfaccia

| Ancoraggio | Contenuto |
|---|---|
| `var qu=new` | luce ambiente (`qu`) e sole con ombre (`kn`) |
| `var rx={` | nomi e rettangoli delle stanze per livello |
| `function Zu(` | `roomAt(x,z,y)` nome stanza/area mostrato in alto |
| `function Ju(` | `floorAt(x,z,y)` quota del pavimento |
| `var Ht={` | giocatore (posizione iniziale, yaw, raggio), tasti `vn`, modalità `In`, livelli visibili `Bs`, OrbitControls `vi` |
| `function lc(` / `function ca(` / `function ox(` | visibilità livelli, cambio modalità camminata/vista dall'alto, pulsanti zona |
| `function Or(` | mostra/nascondi tetto |
| `var walkFov` / `function setWalkFov(` | barra Visuale (FOV 40–110°) e rotella |
| `function updateEyeButton(` | pulsanti occhio Visuale/Mappa |
| `function resetWalkTouches(` | gestione touch (joystick + sguardo) |
| `function Kl(` | collisioni |
| `var Ln=` / `function lx(` / `function Iu(` | minimappa |
| `var ux=new Set` | nomi delle aree esterne |
| `function ha(` | modalità giorno/notte (tasto N); subito dopo i listener di `#floorBtn`/tasto P e `#wallBtn`/tasto M e `#xmasBtn`/tasto X (addobbi natalizi); poi `setOptMenu(` per il menu a tendina `#optMenu` (pulsante `#optBtn`, pannello `#optPanel` con `#roofBtn`/`#floorBtn`/`#wallBtn`/`#xmasBtn`; si chiude con un clic fuori o con Esc) |
| `function ju(` | ciclo di animazione (chiama `updateFrontDoor`, `updateEastGarden`, `updateChristmas`) |
