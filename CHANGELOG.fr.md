## 0.5.0 · 2026-12-11

- Corriger avec un agent est maintenant en bout de chaque ligne, et dans la barre des erreurs cochées : elles partent toutes vers un même agent, chacune avec sa stack trace et son plan s’il y en a un.
- La touche f corrige les erreurs cochées s’il y en a, sinon la ligne courante.

## 0.4.1 · 2026-12-11

- Construite sur la bibliothèque des extensions publiée par Squadron (API 1.32) au lieu d’une copie prise dans l’application ; rien ne change à l’usage.

## 0.4.0 · 2026-12-09

- Le panneau est maintenant un seul tableau : les filtres Toutes, Même cause, Rien à corriger, Plan prêt et Revenues remplacent le bloc de tri, et les colonnes Tri et Plan disent où en est chaque erreur.
- Chaque ligne montre le statut de l’erreur (Nouvelle, Revenue, En hausse), ses utilisateurs, occurrences, âge et dernière occurrence ; les en-têtes Util., Occ., Âge et Vue trient la liste.
- Un clic sur une ligne déplie son détail sur place : Corriger avec un agent, Analyser et planifier, Résoudre, Ignorer, Ouvrir dans Sentry, l’analyse avec sa date, et la stack trace.
- Les erreurs cochées ont une barre en bas pour les résoudre, les ignorer ou les fusionner. Fusionner et tout résoudre demandent maintenant sur place, avec Annuler, au lieu d’un second clic.
- Sans occurrence depuis [n] jours › Lister fait du tableau cette liste, avec Résoudre et Tout résoudre.
- Clavier : j et k pour se déplacer, x pour cocher, o pour ouvrir, r pour résoudre, i pour ignorer, m pour fusionner, a pour analyser, f pour corriger, Échap pour fermer, ? pour les lister. Les lettres sont les mêmes qu’en anglais.
- Avec plusieurs organisations Sentry, Projets range les projets sous chacune d’elles.
- Ajouter une organisation, dans le panneau, ouvre le formulaire du compte dans Réglages.
- Sous 560 px de large, le tableau garde Erreur, Occ. et Vue, et montre le tri et le plan sous le titre.
- Le panneau, les notifications, le tri et les analyses suivent la langue choisie dans Réglages › Préférences de Squadron. Demande Squadron 0.86.

## 0.3.1 · 2026-11-27

- L’analyse automatique de chaque erreur nouvelle ou revenue est maintenant coupée par défaut : plusieurs personnes suivant le même projet Sentry analyseraient chacune chaque erreur sur leur forfait. Analyser et planifier reste sur chaque erreur.

## 0.3.0 · 2026-11-27

- La liste donne le total des erreurs non résolues des projets suivis, et se trie par dernière occurrence, plus récentes, plus d’occurrences ou plus d’utilisateurs.
- Chaque erreur montre ses occurrences, son âge et ses utilisateurs, avec Résoudre et Ignorer à droite, et son détail d’un clic : occurrences, utilisateurs, première et dernière occurrence datées, statut, niveau, projet.
- Des cases à cocher sélectionnent des erreurs, ou toutes, pour les résoudre, les ignorer ou les fusionner d’un coup ; fusionner demande deux erreurs d’un même projet Sentry et un second clic.
- Le bouton d’un groupe du tri coche maintenant ses erreurs, pour les fusionner depuis la sélection.

## 0.2.0 · 2026-11-27

- Tri par Haiku : les erreurs d’un même projet de même cause regroupées, avec **Fusionner dans Sentry**.
- Les erreurs qui n’ont rien à corriger (une mise en production, un environnement local, un test) mises de côté avec leur raison, à résoudre ou ignorer une à une ou toutes d’un coup ; elles ne sont pas analysées automatiquement.
- **Sans occurrence depuis [n] jours › Lister** : les erreurs non résolues sans événement depuis ce nombre de jours, retenu par projet, à résoudre quand vous le décidez.
- L’analyse écrit maintenant un diagnostic, un plan numéroté et ce qu’il faut vérifier. **Analyser et planifier** la lance sur n’importe quelle erreur quand l’analyse automatique est coupée.
- **Corriger avec un agent** demande à l’agent de présenter son plan et d’attendre votre accord avant de modifier un fichier.
- Fusionner et tout résoudre demandent un second clic.

## 0.1.0 · 2026-11-24

- Première version : les erreurs Sentry non résolues des projets que vous suivez, dans un panneau à côté de vos agents.
- Chaque erreur nouvelle ou revenue arrive avec une notification et une correction proposée par Claude Code, qui lit le dépôt sans le modifier : un diagnostic, un diff et ce qu’il faut vérifier.
- Corriger avec un agent ouvre Nouvel agent avec l’erreur, la proposition et la stack trace ; Résoudre et Ignorer agissent dans Sentry.
- Les agents peuvent lire les erreurs et leurs stack traces avec `sentry_issues` et `sentry_issue`.
