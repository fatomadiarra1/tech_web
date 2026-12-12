# Politique de sécurité

## Signaler une vulnérabilité
Merci d'écrire à **fatomadiarra.sec@gmail.com** avec l'objet « Sécurité – Portfolio ». N'ouvrez pas d'issue publique pour une faille. Une réponse est donnée dans un délai raisonnable.

## Principes appliqués
- Aucun secret dans le code ni dans les variables `VITE_` (exposées au navigateur).
- Formulaire : validation serveur, champ piège anti-spam, contrôle d'origine, limitation de débit, aucune donnée stockée.
- En-têtes HTTP de sécurité (CSP restrictive, HSTS, `frame-ancestors 'none'`, etc.) via `vercel.json`.
- Dépendances surveillées par Dependabot et `npm audit` en CI.

## Limites connues
Le code front-end livré au navigateur reste inspectable : la sécurité repose sur le serveur et la configuration, pas sur l'obscurité.
