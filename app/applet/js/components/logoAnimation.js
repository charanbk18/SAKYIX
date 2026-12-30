/**
 * Animated SAKYIX logo, shared by the welcome and logout screens.
 * Login:  halves split and join, then the arrowhead flies off upwards and its tail downwards.
 * Logout: both ends of the arrow fly back in, then the halves split and join.
 */
const layers = ['blue', 'red', 'streaks', 'arrow'];

// Load the layers early so the animation never starts on blank images.
layers.forEach(name => { new Image().src = `assets/logo-${name}.png`; });

export function animatedLogo(reverse = false) {
  return `
    <div class="logo-animation ${reverse ? 'logo-reverse' : ''}">
      ${layers.map(name => `<img src="assets/logo-${name}.png" alt="${name === 'red' ? 'SAKYIX Logo' : ''}" class="logo-layer layer-${name}" />`).join('')}
    </div>
    <style>
      .logo-animation { position: relative; width: 180px; height: 180px; flex-shrink: 0; }
      .logo-layer { position: absolute; inset: 0; width: 100%; height: 100%; will-change: transform; }
      .layer-blue { z-index: 1; animation: blueBack 3s ease-in-out both; }
      .layer-red { z-index: 2; animation: redForward 3s ease-in-out both; }
      .layer-streaks { z-index: 3; animation: tailFly 0.9s cubic-bezier(0.5, 0, 0.9, 0.5) 2.6s both; }
      .layer-arrow { z-index: 4; animation: arrowFly 0.9s cubic-bezier(0.5, 0, 0.9, 0.5) 2.6s both; }

      .logo-reverse .layer-arrow { animation: arrowFly 0.9s cubic-bezier(0.5, 0, 0.9, 0.5) 0s reverse both; }
      .logo-reverse .layer-streaks { animation: tailFly 0.9s cubic-bezier(0.5, 0, 0.9, 0.5) 0s reverse both; }
      .logo-reverse .layer-blue, .logo-reverse .layer-red { animation-delay: 0.8s; }

      @keyframes redForward {
        0%, 16% { transform: translate(0, 0) scale(1); filter: none; }
        40%, 60% { transform: translate(-22px, -26px) scale(1.22); filter: drop-shadow(0 14px 22px rgba(255, 40, 40, 0.65)); }
        80%, 100% { transform: translate(0, 0) scale(1); filter: none; }
      }
      @keyframes blueBack {
        0%, 16% { transform: translate(0, 0) scale(1); filter: none; }
        40%, 60% { transform: translate(22px, 26px) scale(0.78); filter: brightness(0.7); }
        80%, 100% { transform: translate(0, 0) scale(1); filter: none; }
      }
      @keyframes arrowFly {
        from { transform: translate(0, 0) scale(1); }
        to { transform: translate(100vmax, -100vmax) scale(1.4); }
      }
      @keyframes tailFly {
        from { transform: translate(0, 0) scale(1); }
        to { transform: translate(-100vmax, 100vmax) scale(1.4); }
      }
    </style>`;
}
