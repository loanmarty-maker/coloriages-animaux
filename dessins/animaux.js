const CORPS_POISSON = ovale(185, 195, 120, 82);
const CARAPACE = 'M90 290C90 140 310 140 315 290Q200 315 90 290Z';
const TETE_CHAT = ovale(200, 150, 100, 82);
const VENTRE_HIBOU = ovale(200, 270, 66, 66);
const QUEUE_RENARD = 'M270 400C300 350 330 330 340 250C405 310 400 380 350 400Z';
const CHAPEAU = 'M160 88L200 14L240 88Q200 104 160 88Z';
const CORPS_PAPILLON = ovale(200, 218, 15, 76);

ajouterCategorie('animaux', 'Animaux', 'lion', [
  {
    id: 'lion', nom: 'Lion',
    palette: ['#a5e0f5', '#7cc552', '#ffd93b', '#f9b64a', '#ee7a26', '#b0481c', '#f79a9a', '#ffe9c4'],
    zones: [
      zone(1, FOND),
      zone(3, ovale(48, 48, 32)),
      zone(2, 'M0 320Q200 275 400 320L400 400L0 400Z'),
      zone(4, ovale(200, 350, 82, 78)),
      ...Array.from({length: 16}, (_, i) => {
        const angle = i * 22.5;
        const radians = angle * Math.PI / 180;
        return zone(i % 2 ? 5 : 6, ovale(200 + 112 * Math.cos(radians), 195 + 112 * Math.sin(radians), 42, 27, angle));
      }),
      ...paire(4, 128, 118, 27), ...paire(7, 128, 118, 14),
      zone(4, ovale(200, 195, 94, 88)),
      ...paire(7, 136, 224, 18, 13),
      zone(8, ovale(200, 232, 45, 33)),
      zone(6, 'M178 207Q200 196 222 207Q216 226 200 229Q184 226 178 207Z'),
      ...paire(8, 158, 384, 32, 19)
    ],
    yeux: [[160, 180, 10], [240, 180, 10]],
    traits: 'M200 229V240M200 240Q187 256 173 244M200 240Q213 256 227 244M150 376V386M166 376V386M234 376V386M250 376V386'
  },
  {
    id: 'elephant', nom: 'Éléphant',
    palette: ['#ffe9a8', '#8ccf5a', '#9cc0e6', '#6d97cc', '#f9a8bd', '#fff6de', '#ffc21a', '#ec4a4a'],
    zones: [
      zone(1, FOND),
      zone(2, 'M0 330Q200 295 400 330L400 400L0 400Z'),
      zone(8, ovale(352, 42, 26, 32)), zone(7, ovale(46, 48, 26, 32)),
      zone(4, ovale(200, 325, 102, 82)),
      ...paire(3, 146, 380, 36, 24),
      ...paire(4, 84, 172, 72, 88, -8), ...paire(5, 88, 176, 47, 62, -8),
      zone(7, CHAPEAU), zone(8, 'M0 44L400 44L400 66L0 66Z', CHAPEAU), zone(8, ovale(200, 14, 12)),
      zone(3, ovale(200, 165, 88, 86)),
      ...miroir(6, 'M154 222Q152 264 116 272Q138 244 136 214Z'),
      zone(3, 'M164 200C166 250 160 300 184 330C202 350 238 346 242 320L216 310C214 320 206 316 204 304C198 276 234 244 236 200Q200 182 164 200Z'),
      ...paire(5, 140, 196, 15, 11)
    ],
    yeux: [[162, 155, 10], [238, 155, 10]],
    traits: 'M168 234Q190 244 216 236M170 262Q188 270 208 264M175 290Q188 296 200 292M352 74Q344 88 354 102M46 80Q54 92 44 104M128 384V394M146 386V396M254 386V396M272 384V394'
  },
  {
    id: 'poisson', nom: 'Poisson',
    palette: ['#5cc8ee', '#f7dc9c', '#4cb56a', '#ff8a2b', '#ee4f58', '#fff3d6', '#ffd034', '#c9f3ff'],
    zones: [
      zone(1, FOND),
      zone(3, 'M42 370C12 320 70 295 34 235C94 285 60 320 84 370Z'),
      zone(3, 'M340 370C372 320 326 290 356 285C306 290 345 320 306 370Z'),
      zone(2, 'M0 350Q100 325 200 350Q300 372 400 345L400 400L0 400Z'),
      zone(7, etoile(200, 372, 24)),
      zone(5, 'M285 190Q335 122 380 112Q352 195 380 278Q335 268 285 200Z'),
      zone(5, 'M120 130Q190 35 262 125L230 150L140 150Z'),
      zone(5, 'M155 262Q195 338 240 258Z'),
      zone(4, CORPS_POISSON),
      zone(6, 'M150 90Q185 195 150 300L188 300Q223 195 188 90Z', CORPS_POISSON),
      zone(6, 'M222 90Q257 195 222 300L254 300Q289 195 254 90Z', CORPS_POISSON),
      zone(7, 'M0 0L118 0Q160 195 118 400L0 400Z', CORPS_POISSON),
      zone(5, 'M182 200Q236 176 244 212Q236 246 182 226Z'),
      zone(8, ovale(44, 118, 15)), zone(8, ovale(78, 62, 22)), zone(8, ovale(30, 48, 12)), zone(8, ovale(345, 52, 18))
    ],
    yeux: [[108, 176, 11, 21]],
    traits: 'M70 218Q86 236 106 224M330 160Q340 195 330 230M352 150Q360 195 352 242'
  },
  {
    id: 'papillon', nom: 'Papillon',
    palette: ['#bfeaf8', '#86cc58', '#7b5fe0', '#ff9fce', '#2fa7e0', '#ffe066', '#ff7043', '#6b4632'],
    zones: [
      zone(1, FOND),
      zone(2, 'M0 345Q200 305 400 345L400 400L0 400Z'),
      ...miroir(3, 'M196 185C172 90 90 25 38 66C0 112 50 220 196 212Z'),
      ...miroir(4, 'M168 176C146 112 96 72 64 94C42 126 82 188 168 190Z'),
      ...paire(6, 92, 122, 17), ...paire(7, 130, 156, 12),
      ...miroir(5, 'M196 208C108 206 50 250 72 310C94 362 182 330 198 238Z'),
      ...paire(6, 122, 272, 34, 36), ...paire(7, 122, 272, 16),
      zone(8, CORPS_PAPILLON),
      ...[195, 225, 255].map(y => zone(6, `M150 ${y}L250 ${y}L250 ${y + 14}L150 ${y + 14}Z`, CORPS_PAPILLON)),
      zone(7, ovale(200, 134, 25)),
      ...paire(6, 150, 58, 10),
      ...fleur(7, 6, 42, 358, 17), ...fleur(4, 6, 358, 358, 17), ...fleur(3, 6, 200, 364, 15)
    ],
    yeux: [[191, 131, 4], [209, 131, 4]],
    traits: 'M190 111Q182 74 158 64M210 111Q218 74 242 64M192 143Q200 151 208 143'
  },
  {
    id: 'tortue', nom: 'Tortue',
    palette: ['#b9e8f7', '#ffd23f', '#a5d84f', '#58b368', '#c98a4b', '#ffb45c', '#e8743b', '#7a4a2b', '#f58fb0'],
    zones: [
      zone(1, FOND),
      zone(2, ovale(338, 58, 34)),
      zone(3, 'M0 300Q200 262 400 300L400 400L0 400Z'),
      zone(4, 'M296 285L360 312L286 312Z'),
      zone(4, ovale(136, 318, 29, 36)), zone(4, ovale(262, 318, 29, 36)),
      zone(4, 'M126 302L88 306Q38 306 32 252Q30 200 76 200Q118 202 116 250L136 265Z'),
      zone(5, CARAPACE),
      zone(7, 'M170 205L235 205L262 100L143 100Z', CARAPACE),
      zone(7, 'M143 245L170 282L150 340L40 340L40 245Z', CARAPACE),
      zone(7, 'M262 245L235 282L255 340L365 340L365 245Z', CARAPACE),
      zone(6, 'M170 205L235 205L262 245L235 282L170 282L143 245Z', CARAPACE),
      zone(8, 'M84 283Q200 313 322 283Q328 304 312 309Q200 337 94 309Q78 304 84 283Z'),
      zone(9, ovale(90, 262, 11, 9)),
      ...fleur(9, 2, 52, 356, 17), ...fleur(7, 2, 346, 350, 17), ...fleur(9, 2, 200, 368, 14)
    ],
    yeux: [[64, 236, 8]],
    traits: 'M42 262Q54 280 74 274M125 344V352M138 346V354M252 346V354M266 344V352'
  },
  {
    id: 'chat', nom: 'Chat',
    palette: ['#ffd9e6', '#c98d5b', '#5fb7a6', '#f7a13d', '#fff0d2', '#f27d93', '#c9601c', '#4d7fe0', '#ffd93b'],
    zones: [
      zone(1, FOND),
      zone(2, 'M0 320L400 320L400 400L0 400Z'),
      zone(3, ovale(200, 366, 176, 30)),
      zone(4, 'M250 325C340 340 362 262 326 222C318 202 346 190 358 210C398 272 370 380 250 368Z'),
      zone(4, 'M136 370C118 290 150 215 200 215C250 215 282 290 264 370Q200 392 136 370Z'),
      zone(5, ovale(200, 318, 36, 46)),
      ...paire(5, 168, 372, 28, 16),
      zone(8, 'M146 222Q200 258 254 222L260 244Q200 280 140 244Z'),
      zone(9, ovale(200, 264, 13)),
      ...miroir(4, 'M110 135L108 38L184 80Z'), ...miroir(6, 'M124 108L122 64L158 84Z'),
      zone(4, TETE_CHAT),
      zone(7, 'M188 50L212 50L205 114L195 114Z', TETE_CHAT),
      ...miroir(7, 'M152 50L174 50L180 102Z', TETE_CHAT),
      ...miroir(7, 'M90 138L136 150L90 160Z', TETE_CHAT),
      ...miroir(7, 'M90 170L134 172L100 192Z', TETE_CHAT),
      zone(5, ovale(200, 186, 38, 26)),
      zone(6, 'M186 170Q200 162 214 170Q210 182 200 185Q190 182 186 170Z'),
      zone(8, ovale(58, 340, 36))
    ],
    yeux: [[160, 142, 12], [240, 142, 12]],
    traits: 'M200 185V192M200 192Q190 204 180 195M200 192Q210 204 220 195M32 322Q60 330 84 352M26 340Q52 344 70 368M44 310Q74 318 92 334M160 366V376M174 366V376M226 366V376M240 366V376'
  },
  {
    id: 'hibou', nom: 'Hibou',
    palette: ['#6f8fe0', '#ffe27a', '#a8693a', '#6cc06a', '#8a5a3c', '#c78a55', '#ffe8c7', '#f3b27a', '#ff8f2e'],
    zones: [
      zone(1, FOND),
      zone(2, ovale(344, 58, 38)),
      zone(2, etoile(48, 56, 24)), zone(2, etoile(40, 200, 16)), zone(2, etoile(362, 190, 18)),
      zone(5, 'M160 325L240 325L228 394L172 394Z'),
      zone(3, 'M0 335Q200 318 400 338L400 368Q200 348 0 365Z'),
      zone(4, ovale(42, 322, 32, 15, -25)), zone(4, ovale(360, 322, 32, 15, 25)), zone(4, ovale(78, 374, 28, 13, 25)),
      zone(6, 'M100 125L90 50Q135 82 200 80Q265 82 310 50L300 125C332 205 312 342 200 345C88 342 68 205 100 125Z'),
      zone(7, VENTRE_HIBOU),
      ...[[164, 238], [200, 238], [236, 238], [146, 270], [182, 270], [218, 270], [254, 270], [164, 302], [200, 302], [236, 302]]
        .map(([x, y]) => zone(8, ovale(x, y, 14), VENTRE_HIBOU)),
      ...miroir(5, 'M88 172C58 230 74 306 134 330C142 268 126 208 88 172Z'),
      ...paire(8, 154, 146, 47), ...paire(2, 154, 146, 34),
      zone(9, 'M184 160L216 160L200 200Z'),
      ...paire(9, 170, 340, 20, 11)
    ],
    yeux: [[158, 148, 13, 20], [242, 148, 13, 20]],
    traits: 'M164 334V346M176 334V346M224 334V346M236 334V346'
  },
  {
    id: 'renard', nom: 'Renard',
    palette: ['#fde2b3', '#3f9b74', '#f5822e', '#fff3e2', '#4a2f2a', '#d95d1b', '#a4cf5c', '#ffcf3f'],
    zones: [
      zone(1, FOND),
      zone(8, ovale(200, 34, 26)),
      zone(2, 'M6 340L48 190L92 340Z'), zone(2, 'M314 330L356 150L398 330Z'),
      zone(7, 'M0 325Q200 295 400 325L400 400L0 400Z'),
      zone(3, QUEUE_RENARD), zone(4, 'M300 230L400 230L400 330L372 312L356 334L338 314L318 330Z', QUEUE_RENARD),
      zone(3, 'M118 400C118 320 160 280 200 280C240 280 282 320 282 400Z'),
      zone(4, 'M160 290L240 290L222 340L212 332L200 372L188 332L178 340Z'),
      ...paire(5, 158, 392, 30, 18),
      ...miroir(3, 'M84 155L74 34L172 94Z'), ...miroir(5, 'M100 122L94 68L144 100Z'),
      zone(3, 'M80 140Q200 50 320 140L304 215L200 312L96 215Z'),
      ...miroir(4, 'M83 160L96 215L200 312L186 250L142 212Z'),
      zone(6, 'M166 87Q200 78 234 87L200 180Z'),
      zone(6, 'M186 250L200 180L214 250L200 312Z'),
      zone(5, ovale(200, 294, 19, 14))
    ],
    yeux: [[148, 184, 11], [252, 184, 11]],
    traits: 'M116 226L92 234M124 238L102 252M284 226L308 234M276 238L298 252'
  },
  dessin('panda', 'Panda', [
    zone('menthe', FOND),
    ...[28, 62, 338, 372].flatMap((x, i) => serie(6, j => zone((i + j) % 2 ? 'vert' : 'pomme', rect(x - 11, j * 68 - 10 - (i % 2) * 24, 22, 66, 5)))),
    ...miroir('sapin', 'M72 90Q110 60 128 84Q100 104 72 90Z'), ...miroir('sapin', 'M18 210Q-10 180 4 150Q34 180 18 210Z'),
    zone('sable', colline(345, 40)),
    ...paire('ardoise', 124, 88, 34), ...paire('rose', 124, 90, 17),
    zone('creme', ovale(200, 310, 98, 88)),
    ...paire('ardoise', 112, 285, 26, 52, 28),
    zone('perle', ovale(200, 318, 56, 54)),
    zone('creme', ovale(200, 168, 106, 90)),
    ...paire('ardoise', 158, 166, 25, 32, 28),
    ...paire('rose', 124, 206, 17, 12),
    zone('perle', ovale(200, 210, 36, 26)), zone('gris', 'M184 198Q200 190 216 198Q212 214 200 216Q188 214 184 198Z'),
    ...paire('ardoise', 126, 366, 42, 34, -15), ...paire('rose', 122, 372, 17, 14),
    ...[[100, 346], [120, 340], [141, 348]].flatMap(([x, y]) => paire('rose', x, y, 7)),
    zone('pomme', 'M176 268L238 226L246 238L184 280Z'), zone('vert', 'M238 230Q246 196 284 200Q276 234 238 230Z'), zone('vert', 'M214 246Q226 276 262 270Q250 240 214 246Z'),
    ...miroir('ardoise', 'M130 250Q168 246 186 268Q184 290 164 288Q136 284 120 280Z')
  ], {yeux: [[162, 164, 8, 13], [238, 164, 8, 13]], traits: 'M200 216V222M200 222Q188 234 180 226M200 222Q212 234 220 226'}),
  dessin('paon', 'Paon', [
    zone('ciel', FOND), zone('pomme', colline(330)),
    ...serie(11, i => zone(cycle(['turquoise', 'vert'], i), petale(200, 285, 40, 262, 62, -180 + i * 18))),
    ...serie(11, i => {
      const {x, y} = polaire(200, 285, 200, -180 + i * 18);
      return [zone('jaune', ovale(x, y, 24)), zone('bleu', ovale(x, y, 15)), zone('prune', ovale(x, y, 7))];
    }),
    ...serie(9, i => zone(cycle(['citron', 'menthe'], i), petale(200, 285, 30, 150, 34, -170 + i * 20))),
    zone('orange', rect(180, 350, 9, 34)), zone('orange', rect(211, 350, 9, 34)),
    zone('bleu', 'M176 150C176 215 140 250 140 300C140 350 170 366 200 366C230 366 260 350 260 300C260 250 224 215 224 150Z'),
    ...serie(3, i => serie(3 + i % 2, j => zone('azur', ovale(200 + (j - (2 + i % 2) / 2) * 28, 270 + i * 26, 12)))),
    ...[-24, 0, 24].map(a => zone('turquoise', petale(200, 125, 20, 62, 7, a - 90))),
    ...[-24, 0, 24].map(a => { const {x, y} = polaire(200, 125, 66, a - 90); return zone('bonbon', ovale(x, y, 7)); }),
    zone('bleu', ovale(200, 140, 32)), ...paire('perle', 187, 134, 11, 13),
    zone('orange', poly(190, 148, 210, 148, 200, 170)),
    ...fleur('rose', 'jaune', 45, 370, 13), ...fleur('corail', 'citron', 355, 370, 13)
  ], {yeux: [[188, 135, 5], [212, 135, 5]]})
]);
