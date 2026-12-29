/**
 * SAKYIX Thank-You Screen Component
 * Displayed after logout for 4 seconds with sign-in again button.
 */

export function renderThankYouScreen(container, onSignInAgain) {
  container.innerHTML = `
    <div style="position: fixed; inset: 0; background: #000000; color: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 9999; font-family: 'Inter', sans-serif; padding: 2rem; text-align: center; animation: fadeIn 0.4s ease;">
      <div style="display: flex; flex-direction: column; align-items: center; gap: 16px; max-width: 420px; width: 100%;">
        <img src="assets/logo.png" alt="SAKYIX Logo" style="width: 72px; height: 72px; object-fit: contain; border-radius: 16px;" />
        <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.025em; color: #FFFFFF; margin: 0;">SAKYIX</h1>
        <h2 style="font-size: 1.25rem; font-weight: 600; color: #FFFFFF; margin-top: 0.5rem;">Thank you for visiting!</h2>
        <p style="font-size: 0.95rem; color: #94A3B8; line-height: 1.5; margin-bottom: 1.5rem;">You have logged out. Keep learning, and see you soon.</p>
        
        <button id="signin-again-btn" style="background-color: #1E5CFF; color: #FFFFFF; border: none; border-radius: 8px; padding: 0.75rem 1.5rem; font-size: 0.95rem; font-weight: 600; cursor: pointer; width: 100%; transition: background-color 0.2s;">
          Sign in again
        </button>
      </div>
    </div>

    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @media (prefers-reduced-motion: reduce) {
        * { animation: none !important; }
      }
    </style>
  `;

  if (window.history && window.history.replaceState) {
    window.history.replaceState({ screen: 'thankyou' }, '', '#logout');
  }

  const timer = setTimeout(() => {
    onSignInAgain();
  }, 4000);

  const btn = container.querySelector('#signin-again-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      clearTimeout(timer);
      onSignInAgain();
    });
  }
}
