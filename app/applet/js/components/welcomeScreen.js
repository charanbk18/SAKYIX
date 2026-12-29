/**
 * SAKYIX Logo Split & Transform Animation Component (Welcome Screen)
 * Logo divided into 2 parts: Upper part and Lower part.
 * - Upper part moves forward (scale 115%).
 * - Lower part moves backward (scale 85%).
 * Timeline (3 seconds):
 * - 0 to 0.5s: Complete logo fades in at centre.
 * - 0.5 to 1.5s: Upper part moves forward / scales 115%, lower part moves backward / scales 85%.
 * - 1.5 to 2.2s: Both parts return smoothly and lock into original "S".
 * - 2.2 to 3s: Settles and shows "Welcome to SAKYIX!".
 */

export function renderWelcomeScreen(container, onComplete) {
  container.innerHTML = `
    <div class="welcome-screen-root">
      <div class="logo-animation-container">
        <!-- Upper Part of Logo (Moves Forward) -->
        <div class="logo-part upper-part">
          <img src="assets/logo.png" alt="SAKYIX Logo Upper" class="logo-img-slice upper-img" />
        </div>

        <!-- Lower Part of Logo (Moves Backward) -->
        <div class="logo-part lower-part">
          <img src="assets/logo.png" alt="SAKYIX Logo Lower" class="logo-img-slice lower-img" />
        </div>
      </div>

      <div class="welcome-text-wrap" id="welcome-text">
        <h1 class="welcome-title">SAKYIX</h1>
        <h2 class="welcome-greeting">Welcome to SAKYIX!</h2>
        <p class="welcome-subtitle">Getting your dashboard ready...</p>
      </div>
    </div>

    <style>
      .welcome-screen-root {
        position: fixed;
        inset: 0;
        background: #000000;
        color: #FFFFFF;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        font-family: 'Inter', sans-serif;
        padding: 2rem;
        overflow: hidden;
      }

      .logo-animation-container {
        position: relative;
        width: 180px;
        height: 180px;
        animation: logoFadeIn 0.5s ease-in-out forwards;
      }

      .logo-part {
        position: absolute;
        left: 0;
        width: 100%;
        height: 50%;
        overflow: hidden;
        will-change: transform;
      }

      .upper-part {
        top: 0;
        animation: upperPartAnim 3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        transform-origin: center bottom;
      }

      .lower-part {
        bottom: 0;
        animation: lowerPartAnim 3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        transform-origin: center top;
      }

      .logo-img-slice {
        position: absolute;
        left: 0;
        width: 180px;
        height: 180px;
        object-fit: contain;
      }

      .upper-img {
        top: 0;
      }

      .lower-img {
        bottom: 0;
      }

      .welcome-text-wrap {
        margin-top: 2rem;
        opacity: 0;
        transform: translateY(15px);
        transition: opacity 0.5s ease, transform 0.5s ease;
        text-align: center;
      }

      .welcome-title {
        font-size: 2rem;
        font-weight: 800;
        letter-spacing: -0.025em;
        margin: 0;
        color: #FFFFFF;
      }

      .welcome-greeting {
        font-size: 1.25rem;
        font-weight: 600;
        margin-top: 0.5rem;
        color: #FFFFFF;
      }

      .welcome-subtitle {
        font-size: 0.9rem;
        color: #94A3B8;
        margin-top: 0.25rem;
      }

      /* Keyframes */
      @keyframes logoFadeIn {
        0% { opacity: 0; transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1); }
      }

      @keyframes upperPartAnim {
        0% { transform: scale(1) translateY(0); }
        16.6% { transform: scale(1) translateY(0); } /* 0.5s */
        40% { transform: scale(1.15) translateY(-14px); } /* 1.2s - forward, grow to 115% */
        50% { transform: scale(1.15) translateY(-14px); } /* 1.5s */
        73.3% { transform: scale(1) translateY(0); } /* 2.2s - locked back */
        100% { transform: scale(1) translateY(0); }
      }

      @keyframes lowerPartAnim {
        0% { transform: scale(1) translateY(0); }
        16.6% { transform: scale(1) translateY(0); } /* 0.5s */
        40% { transform: scale(0.85) translateY(14px); } /* 1.2s - backward, shrink to 85% */
        50% { transform: scale(0.85) translateY(14px); } /* 1.5s */
        73.3% { transform: scale(1) translateY(0); } /* 2.2s - locked back */
        100% { transform: scale(1) translateY(0); }
      }

      @media (prefers-reduced-motion: reduce) {
        .upper-part, .lower-part { animation: none !important; }
        .logo-animation-container { animation: logoFadeIn 0.5s ease forwards; }
      }
    </style>
  `;

  if (window.history && window.history.replaceState) {
    window.history.replaceState({ screen: 'welcome' }, '', '#welcome');
  }

  setTimeout(() => {
    const textWrap = container.querySelector('#welcome-text');
    if (textWrap) {
      textWrap.style.opacity = '1';
      textWrap.style.transform = 'translateY(0)';
    }
  }, 2500);

  const totalTimer = setTimeout(() => {
    onComplete();
  }, 3500);

  container.addEventListener('click', () => {
    clearTimeout(totalTimer);
    onComplete();
  }, { once: true });
}
