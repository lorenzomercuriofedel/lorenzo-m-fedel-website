# Lorenzo Mercurio Fedel

Sito aziendale Next.js in italiano, inglese e tedesco. La lingua è selezionata tramite `?lang=en` o `?lang=de`.

## Avvio

Richiede Node.js 20.9 o successivo.

```sh
npm ci
npm run dev
npm run build
npm start
```

## Consulenze

Il pulsante di richiesta consulenza apre un popup con i contatti email e WhatsApp presenti anche nel footer.

## Dominio

Collegare `lorenzo-fedel.it` al progetto Vercel.
Impostare `NEXT_PUBLIC_SITE_URL=https://lorenzo-fedel.it` in produzione.
Il sito necessita di un runtime Next.js.

L’area meteo è stata rimossa: il relativo sito è gestito separatamente su meteopine.it.

## Link del biglietto da visita

`/biglietto` rimanda alla homepage. Per attivare il conteggio persistente, collega al progetto uno store privato Vercel Blob per Production. Il collegamento può usare `BLOB_STORE_ID` con l’autenticazione OIDC di Vercel oppure `BLOB_READ_WRITE_TOKEN`. Dopo il deploy, apri **Storage → Blob** e scarica `biglietto/aperture.json` per leggere il totale. Prima della prima apertura registrata il file è assente. I test su deploy Preview non incrementano il totale.

