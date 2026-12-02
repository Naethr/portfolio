# Pack Tech / Brass — Portfolio

Extraire le dossier `tech-brass` dans `public/images/` du projet. Les chemins deviennent `/images/tech-brass/<nom>.webp`.

10 motifs indépendants extraits de planches générées, nettoyés et recolorés, WebP sans perte avec canal alpha. Aucun fond uni incorporé. Dimensions natives après découpe, pas de fausse haute résolution.

- `projects-left.webp` — Projets : pistes verticales à gauche (309 × 647 px).
- `projects-right.webp` — Projets : pistes verticales à droite (286 × 648 px).
- `skills-corner-left.webp` — Compétences : repères et circuits en haut à gauche (412 × 421 px).
- `skills-corner-right.webp` — Compétences : circuits en haut à droite (437 × 377 px).
- `about-diagonal.webp` — À propos : piste diagonale latérale (323 × 402 px).
- `about-precision.webp` — À propos : coin de précision (234 × 243 px).
- `timeline-traces.webp` — Parcours : décor de fond bas, jamais sur les jalons (586 × 175 px).
- `timeline-arc.webp` — Parcours : arc technique de fond en marge (323 × 290 px).
- `contact-traces.webp` — Contact : pistes horizontales asymétriques (678 × 97 px).
- `contact-node.webp` — Contact : nœud de précision en marge (292 × 290 px).

## Intégration

- Ne remplacer que les assets décoratifs des sections Projets, Compétences, À propos, Parcours et Contact. Ne pas modifier Hero, overlay sticky, textes, captures, portrait, logos, modales ou grille.
- Pour Parcours : fond uniquement. Garder les sphères, l’axe, les jalons, les logos et toute la logique de la frise. Éviter de placer les tracés derrière les textes et l’axe.
- Contact et footer restent un seul panneau. À propos et Parcours restent un seul panneau.
- Utiliser les motifs avec une opacité adaptée et une largeur raisonnable, conserver les proportions. Ne pas les agrandir excessivement : les motifs ont été découpés dans des planches. Limiter à un ou deux motifs par zone.
- `pointer-events: none`, décoration non accessible aux lecteurs d’écran. Réduire la taille ou masquer les motifs gênants sur mobile. Respecter les thèmes clair/sombre et `prefers-reduced-motion`.
- Si impulsion lumineuse : utiliser un petit élément CSS indépendant aligné sur un segment droit, uniquement si l’effet est cohérent. Aucun nouveau moteur d’animation.
- Ne pas réintroduire les anciens dégradés inter-sections ni les décors fantasy figuratifs.
