/**
 * SAKYIX Welcome Screen
 * The S splits by colour: the red half comes forward, the blue half moves back,
 * then both lock together and "Welcome to SAKYIX!" appears.
 */

import { animatedLogo } from './logoAnimation.js';

export function renderWelcomeScreen(container, onComplete) {
  container.innerHTML = `
    <div class="welcome-screen-root">
      <div class="logo-stage">
        <span class="ring"></span><span class="ring ring-blue"></span>
        ${animatedLogo()}
      </div>

      <div class="welcome-text-wrap" id="welcome-text">
        <h1 class="welcome-title" aria-label="SAKYIX">${[...'SAKYIX'].map((c, i) => `<span aria-hidden="true" style="animation-delay:${2.4 + i * 0.08}s">${c}</span>`).join('')}</h1>
        <h2 class="welcome-greeting">Welcome to SAKYIX!</h2>
        <p class="welcome-subtitle">Getting your dashboard ready...</p>
        <div class="load-bar"><i></i></div>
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

      .logo-stage { position: relative; animation: logoEnter .7s cubic-bezier(.2,.9,.3,1.4) both; }
      .ring { position: absolute; inset: 0; border-radius: 50%; border: 3px solid #EF4444; opacity: 0; animation: ringOut 1s ease-out 2.35s; }
      .ring-blue { border-color: #1E5CFF; animation-delay: 2.55s; }
      .welcome-title span { display: inline-block; animation: letterUp .4s ease both; }
      .load-bar { width: 180px; height: 4px; margin: 1rem auto 0; border-radius: 4px; background: #1F2937; overflow: hidden; }
      .load-bar i { display: block; height: 100%; background: linear-gradient(90deg, #EF4444, #F59E0B, #1E5CFF); transform-origin: left; animation: loadFill 3.6s linear both; }
      @keyframes logoEnter { from { opacity: 0; transform: scale(.2) rotate(-180deg); } }
      @keyframes ringOut { 0% { opacity: .9; transform: scale(.6); } 100% { opacity: 0; transform: scale(2.4); } }
      @keyframes letterUp { from { opacity: 0; transform: translateY(18px); } }
      @keyframes loadFill { from { transform: scaleX(0); } }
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
  }, 2400);

  const totalTimer = setTimeout(() => {
    onComplete();
  }, 3700);

  container.addEventListener('click', () => {
    clearTimeout(totalTimer);
    onComplete();
  }, { once: true });
}
