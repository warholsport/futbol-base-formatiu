# Futbol base, formatiu?
**Orientacions per a la reflexió i la millora** · Versió pilot 1.1

## Sobre el recurs

**Futbol base, formatiu?** és un recurs digital complementari al llibre del mateix títol, de **David Paredes Calabuig**, una obra actualment en preparació editorial que reflexiona sobre el paper educatiu del futbol base i les condicions necessàries perquè els infants i adolescents aprenguin futbol i creixin a través de la seva pràctica.

El llibre aborda, al llarg de dotze capítols, el projecte formatiu del club, la tasca del cos tècnic, la progressió dels aprenentatges, el valor educatiu de la competició, les oportunitats de participació, la comunicació, la convivència i el benestar dels futbolistes.

L'aplicació neix especialment del **capítol 12, «Com podem saber si estem formant?»**, amb la voluntat de traslladar les reflexions i els instruments del llibre a la pràctica quotidiana dels clubs i escoles de futbol. Està previst que els lectors hi puguin accedir mitjançant un codi QR incorporat al llibre.

## A qui s'adreça?

| Perfil | Finalitat |
| --- | --- |
| **Club o escola de futbol** | Reflexionar sobre el projecte formatiu, l'organització, els criteris compartits i les condicions que fan possible la formació. |
| **Entrenador/a** | Revisar la pròpia intervenció pedagògica, la planificació, les oportunitats d'aprenentatge i l'acompanyament dels futbolistes. |
| **Coordinador/a** | Orientar el lideratge esportiu i pedagògic, el suport al cos tècnic i la coherència del treball entre equips i etapes. |

## Què ofereix?

A partir de les respostes, cada itinerari genera un **informe personalitzat d'orientacions formatives**, amb una representació gràfica dels àmbits, les pràctiques que convé consolidar, els aspectes que cal revisar, les evidències que es poden contrastar i les propostes de millora. L'informe també remet als capítols del llibre relacionats i permet concretar un pla d'actuació.

La finalitat no és determinar si una entitat o un professional és formatiu mitjançant una nota, sinó facilitar la reflexió, identificar necessitats i orientar decisions de millora. Els instruments són d'elaboració pròpia, orientatius i no validats científicament; no constitueixen una certificació.

El recurs està disponible en **català i castellà**, no requereix registre i processa les respostes al navegador, sense enviar-les a cap servidor. Els informes es poden imprimir o desar en PDF.

**Del llibre a la pràctica:** reflexionar sobre què significa formar i identificar què podem fer per formar millor.

[Accés a l'aplicació web (GitHub Pages)](https://warholsport.github.io/futbol-base-formatiu/)

---

## Novetats de la versió 1.1

- Gràfic de teranyina per a tots els àmbits de cada perfil, també en el format d'impressió de l'informe.
- Les respostes PO no tenen puntuació al gràfic.
- Descriptors de resposta sense etiquetes de nivell durant el qüestionari, per afavorir una reflexió més centrada en les pràctiques habituals.
- Reformulació de la pregunta 14 de club i ajust de les instruccions en els dos idiomes.
- Comptador extern encara desactivat. Pendent de validació visual i del PDF en navegador real.

## Informació tècnica

Web estàtica. Els qüestionaris són autocontinguts; el tauler privat de prova utilitza el SDK web de Firebase.

## Com obrir-la
Obre `index.html` amb un navegador. Si el teu dispositiu restringeix els fitxers HTML locals, publica'l a GitHub Pages o utilitza un servidor local. Per generar un PDF, acaba l'itinerari, prem **Imprimeix / Desa en PDF** i selecciona la destinació PDF del navegador (si el dispositiu ho permet).

## Publicació a GitHub Pages
1. Els fitxers `index.html`, `README.md` i `.nojekyll` són a l'arrel de la branca `main`.
2. A Settings → Pages → Build and deployment, tria Deploy from a branch, `main`, `/(root)` i desa, si encara no està configurat.
3. Confirma la URL publicada, prova els tres itineraris i només llavors crea el QR definitiu per al capítol 12. Si utilitzes una URL amb `?origen=qr`, podràs distingir l'origen quan configuris analítica (ara no es registra).

## Contingut
- Club/escola: 15 àmbits basats en la rúbrica del capítol 12.
- Entrenador/a i coordinador/a: 12 àmbits específics cadascun, elaborats a partir dels continguts del llibre.
- Quatre descriptors, PO (pendent d'observar), informes amb perfil gràfic, prioritats, evidències i capítols, pla de millora editable.
- Català i castellà; canviar d'idioma no esborra les respostes.
- No hi ha nota global ni certificació. Els instruments són orientatius, no validats científicament.

## Privacitat
Els visitants no necessiten compte. El comptador públic és desactivat. El tauler privat utilitza Firebase Authentication, Firestore i Fraud Defense; no rep respostes dels qüestionaris. El desament al navegador és voluntari (`localStorage`, clau `futbol-formatiu-v1`). Sense desament, les respostes són a la memòria de la pàgina. Es poden eliminar totes des de Privacitat. L'allotjament web pot tenir registres tècnics d'accés propis. Els PDFs que es guardin són fitxers locals independents.

## Comptador futur (desactivat)
El codi inclou la funció `usageEvent(name,profile)`, protegida per dos interruptors desactivats i una condició de consentiment, cridada en accedir, començar un itinerari i generar un informe. No envia res. Quan es configuri el servei extern, limitar els esdeveniments a comptatges d'ús (`page_view`, `start`, `report_generated` i, si escau, perfil i origen del QR). Mai transmetre respostes, nivells, plans ni textos lliures. Revisar la configuració de consentiment i la informació de privacitat abans d'activar el servei. No posar credencials privades al repositori públic. Per a GA4 s'utilitza l'identificador de mesurament `G-...`, no el correu de Gmail. Firebase Analytics es pot vincular a GA4; per a un comptador públic, valorar un servei de comptatge o una implementació de base de dades amb controls d'abús i permisos segurs.

## Validació de la versió pilot
S'ha verificat la sintaxi JavaScript i la lògica dels tres itineraris amb DOM simulat, les 39 respostes, la conservació en canviar d'idioma, els informes, la crida d'impressió, el desament i l'esborrament local. Cal validar visualment la web i la impressió en navegadors reals i fer una prova pilot amb els tres perfils abans de l'edició impresa. El codi és al repositori; cal activar i verificar GitHub Pages. No s'ha activat el comptador públic.


## Pilot Firebase i tauler privat (pendent de validació)
- `admin.html`: identificació per correu i contrasenya, comprovació del UID autoritzat i lectura restringida per les regles de Firestore. La pàgina és pública com a fitxer estàtic; les dades no ho són.
- `firebase-client.js`: inicialització modular d'App Check amb Fraud Defense, sense Google Analytics. Les claus de configuració web són públiques; no incloure contrasenyes ni claus de comptes de servei.
- `usage_events`: només event, profile, source i createdAt (timestamp de servidor). El perfil intern coord es transforma en coordinator.
- La prova manual d'administrador genera una visita real de prova que apareix als totals. Els totals són esdeveniments, no persones úniques. El tauler limita la consulta a 2.000 registres i avisa si pot ser parcial.
- Els dos interruptors públics continuen desactivats; la interfície de consentiment és en prova, sense enviaments. Abans d'activar-los, cal validar-la, revisar la informació de privacitat i retenció, verificar la configuració web copiada de les captures, i provar la integració en el domini publicat.
- Ordre de desplegament: fusionar el pilot; iniciar sessió a admin.html; registrar una visita de prova; comprovar Firestore i les mètriques d'App Check; provar que altres usuaris no poden llegir ni escriure; activar l'obligatorietat d'App Check per a Firestore; tornar a provar; només aleshores valorar regles de creació pública limitades i activar el comptador amb consentiment. App Check no elimina tots els abusos ni garanteix comptatges exactes. Mantenir Spark i revisar quotes.
- No s'han executat encara proves de navegador real ni d'accés a Firebase.


## Revisió de privacitat i consentiment (pilot, desembre de 2026)

- El comptador públic continua desactivat a index.html i firebase-client.js. Les regles de Firestore en producció encara restringeixen la creació i la lectura al compte administrador.
- La interfície de consentiment bilingüe es pot provar afegint `?privacitat=prova` a l'URL de la versió de prova. No envia dades. Acceptar i rebutjar són opcions equivalents; l'elecció només dura fins que es recarrega o es tanca la pàgina. Es pot modificar des de Privacitat.
- L'avís diferencia el contingut local dels qüestionaris dels esdeveniments d'ús previstos i dels registres tècnics dels proveïdors. No es compten persones úniques.
- Criteri de retenció proposat: 12 mesos per als esdeveniments individuals, després supressió i conservació de totals agregats anònims. Encara no s'ha implantat el procediment; no s'ha habilitat facturació ni TTL.
- Abans d'activar el comptador: confirmar contacte privat del responsable, informació sobre drets i transferències, lloc de tractament, procediment de retenció, controls d'abús i quotes; adaptar i provar les regles; verificar que la retirada del consentiment bloqueja també les escriptures pendents d'App Check i que no hi ha renovacions tècniques innecessàries; validar en navegadors reals i amb la URL QR. No considerar aquesta revisió una auditoria jurídica ni una prova d'integració real.


## Contacte i procediment de retenció (preparació)

- Contacte públic de privacitat confirmat pel responsable: dparedes271081@gmail.com. La política CA/ES identifica el responsable, el consentiment com a base prevista de les estadístiques, els drets aplicables, l'AEPD i els proveïdors. La regió Firestore eur3 (Europa) s'ha verificat a la consola; resta comprovar les garanties de transferència dels serveis associats. Documentació oficial: https://firebase.google.com/docs/firestore/locations.
- Tauler privat: exportació CSV mensual en UTC, per tipus d'esdeveniment, perfil i origen, sense identificadors ni marques temporals individuals. Es consulta el mes complet amb paginació (1.000 per lot), fins a un màxim de seguretat de 20.000 registres per intent; si s'arriba al límit sense confirmar el final, no s'exporta un resultat parcial. Inclou registres de prova. No elimina ni modifica documents.
- Retenció prevista, procediment manual abans de l'activació: cada mes, revisar quins documents superen els 12 mesos; exportar i verificar els recomptes de tots els mesos afectats, guardar l'arxiu agregat en un espai privat i comprovar que coincideix amb la base de dades. Només després suprimir els registres caducats des de la consola, sense tocar la col·lecció ni els registres més recents. Per a mesos parcialment caducats, exportar el mes complet abans de suprimir el primer registre i no sobreescriure l'arxiu amb un recompte posterior parcial; registrar la data, el període i el nombre de supressions. Si no es pot verificar l'arxiu complet, no esborrar-lo a cegues: resoldre el problema abans de la data de retenció. No s'ha automatitzat ni executat cap supressió. Revisar la freqüència perquè el termini màxim es compleixi, o adoptar un termini operatiu més curt amb marge.
- La validació visual del consentiment, les simulacions de les regles actuals i la prova real del tauler han estat efectuades pel responsable. Encara cal provar l'exportació amb dades de prova reals i acabar els controls d'enviament després de retirar el consentiment, la retenció, les condicions dels proveïdors i les noves regles abans d'activar el comptador.
- Les regles actuals, els dos interruptors públics i el pla Spark es mantenen intactes. L'exportació usa lectures de Firestore; cal vigilar les quotes. No s'ha fet cap canvi de facturació.
