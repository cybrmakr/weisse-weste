# Der Hacker mit der weißen Weste

Lead-Seite für den KI-Pentest von Oliver Maicher (alpha:soft).

## Hosting

TanStack Start, Nitro-Preset `vercel`. GitHub Pages kann diese App nicht ausliefern.

Zum Veröffentlichen das Repository in Vercel importieren. Der Build ist `npm run build`. `vercel.json` setzt das Install-Kommando.

## Bilder und Musterbericht

Portrait, Weste, Share-Bild und Musterbericht liegen als Base64 unter `assets-b64/`. `npm run build` schreibt sie vor dem Vite-Build nach `public/`.

## Formulare

Beide Formulare senden per POST an den bestehenden Server. Der Submit-Button wird dabei nicht deaktiviert, sonst bricht der Browser den Versand ab.
