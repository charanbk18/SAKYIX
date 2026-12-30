/**
 * SAKYIX 3D Floating Overlapping Card Auth Component (Sign In & Registration)
 * Tagline: "Connect Students. Share Knowledge. Build Futures."
 */

import { countryList, stateList, collegeList, educationLevels, coursesList, departmentsList, academicYears } from '../data/mockData.js';

export function renderAuth(container, onLoginSuccess, onAdminLogin) {
  let isRegistering = false;
  let selectedAccountType = 'student'; // 'student', 'college_student', 'mentor'
  let loginError = '';

  function render() {
    container.innerHTML = `
      <div class="auth-3d-scene">
        <div class="auth-floating-card">
          <!-- 3D Overlapping Logo Badge -->
          <div class="auth-overlapping-badge">
            <img src="assets/logo.png" alt="SAKYIX Logo" style="width: 54px; height: 54px; object-fit: contain; filter: drop-shadow(0 10px 15px rgba(30, 92, 255, 0.4));" />
          </div>

          <div style="text-align: center; margin-bottom: 1.5rem; margin-top: 1rem;">
            <h1 style="font-size: 1.75rem; font-weight: 900; color: #FFFFFF; letter-spacing: -0.03em; margin-bottom: 0.25rem;">SAKYIX</h1>
            <p style="font-size: 0.85rem; color: #94A3B8;">Connect Students. Share Knowledge. Build Futures.</p>
          </div>

          ${isRegistering ? renderRegistrationForm() : renderLoginForm()}
        </div>
      </div>

      <style>
        .auth-3d-scene {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at 50% 20%, #102044 0%, #050814 100%);
          padding: 3rem 1rem 2rem 1rem;
          perspective: 1000px;
        }
        .auth-floating-card {
          position: relative;
          background: rgba(17, 28, 56, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          padding: 2.5rem 2.25rem 2.25rem 2.25rem;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(30, 92, 255, 0.15);
          transform: translateY(15px);
          animation: cardFloat 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .auth-overlapping-badge {
          position: absolute;
          top: -32px;
          left: 50%;
          transform: translateX(-50%);
          width: 68px;
          height: 68px;
          background: #111C38;
          border: 2px solid rgba(30, 92, 255, 0.5);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(30, 92, 255, 0.3);
        }
        @keyframes cardFloat {
          to { transform: translateY(0); }
        }
        .form-control {
          background: rgba(255, 255, 255, 0.05) !important;
          border: 1px solid rgba(255, 255, 255, 0.12) !important;
          color: #FFFFFF !important;
        }
        .form-control::placeholder {
          color: #94A3B8;
        }
        .form-label {
          color: #E2E8F0 !important;
        }
      </style>
    `;

    attachEvents();
  }

  function renderLoginForm() {
    return `
      <div style="margin-bottom: 1.5rem; text-align: center;">
        <h2 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin-bottom: 0.25rem;">Welcome back</h2>
        <p style="font-size: 0.8rem; color: #94A3B8;">Sign in to your SAKYIX student network account</p>
      </div>

      ${loginError ? `
        <div style="background: rgba(239, 68, 68, 0.15); border: 1px solid var(--danger); color: #FCA5A5; padding: 0.65rem 0.85rem; border-radius: 8px; font-size: 0.8rem; margin-bottom: 1rem;">
          ${loginError}
        </div>
      ` : ''}

      <form id="login-form">
        <div class="form-group" style="margin-bottom: 1rem;">
          <label class="form-label" style="font-weight: 600; font-size: 0.8rem;">Email or Mobile Number</label>
          <input type="text" class="form-control" id="login-identifier" placeholder="Enter your email or mobile number" required style="padding: 0.7rem 0.9rem; border-radius: 8px;" />
        </div>

        <div class="form-group" style="margin-bottom: 1rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
            <label class="form-label" style="font-weight: 600; font-size: 0.8rem; margin-bottom: 0;">Password</label>
            <a href="#" id="forgot-password-link" style="font-size: 0.75rem; color: #60A5FA; text-decoration: none; font-weight: 500;">Forgot password?</a>
          </div>
          <div style="position: relative;">
            <input type="password" class="form-control" id="login-password" placeholder="Enter your password" required style="padding: 0.7rem 0.9rem; border-radius: 8px;" />
            <button type="button" id="toggle-pwd" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; color: #94A3B8; cursor: pointer; font-size: 0.75rem; font-weight: 600;">Show</button>
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 1.25rem;">
          <input type="checkbox" id="remember-me" checked style="width: 15px; height: 15px; accent-color: var(--primary-blue);" />
          <label for="remember-me" style="font-size: 0.8rem; color: #CBD5E1; font-weight: 500;">Remember me on this device</label>
        </div>

        <button type="submit" class="btn btn-primary" style="margin-bottom: 0.75rem; padding: 0.75rem; border-radius: 8px; font-weight: 700;">Sign In</button>
        
        <button type="button" id="google-signin-btn" class="btn btn-outline" style="margin-bottom: 0.75rem; padding: 0.75rem; border-radius: 8px; font-weight: 600; border-color: rgba(255,255,255,0.15); color: #FFFFFF; background: rgba(255,255,255,0.03);">
          <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.18v3.15C3.15 21.32 7.22 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.6H1.18C.43 8.12 0 9.83 0 12s.43 3.88 1.18 5.4l4.09-3.16z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.22 0 3.15 2.68 1.18 6.6l4.09 3.15c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
          Continue with Google
        </button>

        <button type="button" id="admin-login-btn" class="btn btn-outline" style="margin-bottom: 1.25rem; padding: 0.75rem; border-radius: 8px; border-color: rgba(30, 92, 255, 0.6); color: #60A5FA; font-weight: 600; background: rgba(30, 92, 255, 0.08);">
          🛡️ Admin Portal
        </button>

        <div style="text-align: center; font-size: 0.85rem; color: #94A3B8;">
          Don't have an account? <a href="#" id="switch-to-register" style="color: #60A5FA; font-weight: 700; text-decoration: none;">Create New Account</a>
        </div>
      </form>

      <div style="margin-top: 1.25rem; text-align: center; font-size: 0.7rem; color: #94A3B8;">
        By signing in, you agree to our <a href="#" style="color: #60A5FA; text-decoration: none;">Terms & Conditions</a> and <a href="#" style="color: #60A5FA; text-decoration: none;">Privacy Policy</a>.
      </div>
    `;
  }

  function renderRegistrationForm() {
    return `
      <div style="margin-bottom: 1.25rem; text-align: center;">
        <h2 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin-bottom: 0.25rem;">Create Your Account</h2>
        <p style="font-size: 0.8rem; color: #94A3B8;">Join SAKYIX student networking platform</p>
      </div>

      <div class="form-group" style="margin-bottom: 0.75rem;">
        <label class="form-label" style="font-weight: 600; font-size: 0.8rem;">Account Type</label>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;">
          <button type="button" class="btn ${selectedAccountType === 'student' ? 'btn-primary' : 'btn-outline'}" data-type="student" style="padding: 0.45rem; font-size: 0.75rem; border-radius: 6px;">Student</button>
          <button type="button" class="btn ${selectedAccountType === 'college_student' ? 'btn-primary' : 'btn-outline'}" data-type="college_student" style="padding: 0.45rem; font-size: 0.75rem; border-radius: 6px;">College</button>
          <button type="button" class="btn ${selectedAccountType === 'mentor' ? 'btn-primary' : 'btn-outline'}" data-type="mentor" style="padding: 0.45rem; font-size: 0.75rem; border-radius: 6px;">Mentor</button>
        </div>
      </div>

      <form id="register-form" style="max-height: 280px; overflow-y: auto; padding-right: 4px;">
        <div class="form-group" style="margin-bottom: 0.75rem;">
          <label class="form-label" style="font-weight: 600; font-size: 0.8rem;">Full Name</label>
          <input type="text" class="form-control" id="reg-name" placeholder="Enter your full name" required style="padding: 0.6rem 0.85rem; border-radius: 6px;" />
        </div>

        <div class="form-group" style="margin-bottom: 0.75rem;">
          <label class="form-label" style="font-weight: 600; font-size: 0.8rem;">Email Address</label>
          <input type="email" class="form-control" id="reg-email" placeholder="Enter your email address" required style="padding: 0.6rem 0.85rem; border-radius: 6px;" />
        </div>

        <div class="form-group" style="margin-bottom: 0.75rem;">
          <label class="form-label" style="font-weight: 600; font-size: 0.8rem;">Mobile Number</label>
          <input type="tel" class="form-control" id="reg-mobile" placeholder="Enter your mobile number" required style="padding: 0.6rem 0.85rem; border-radius: 6px;" />
        </div>

        <div class="form-group" style="margin-bottom: 0.75rem;">
          <label class="form-label" style="font-weight: 600; font-size: 0.8rem;">Password</label>
          <input type="password" class="form-control" id="reg-password" placeholder="Enter your password" required style="padding: 0.6rem 0.85rem; border-radius: 6px;" />
        </div>

        <div class="form-group" style="margin-bottom: 0.75rem;">
          <label class="form-label" style="font-weight: 600; font-size: 0.8rem;">Confirm Password</label>
          <input type="password" class="form-control" id="reg-confirm" placeholder="Confirm your password" required style="padding: 0.6rem 0.85rem; border-radius: 6px;" />
        </div>

        <button type="submit" class="btn btn-primary" style="margin-top: 0.5rem; margin-bottom: 0.75rem; padding: 0.7rem; border-radius: 6px; font-weight: 700;">Complete Registration</button>

        <div style="text-align: center; font-size: 0.85rem; color: #94A3B8;">
          Already have an account? <a href="#" id="switch-to-login" style="color: #60A5FA; font-weight: 700; text-decoration: none;">Sign In</a>
        </div>
      </form>
    `;
  }

  function attachEvents() {
    if (!isRegistering) {
      const loginForm = document.getElementById('login-form');
      if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const identifier = document.getElementById('login-identifier').value.trim();
          const password = document.getElementById('login-password').value.trim();

          if (!identifier || !password) {
            loginError = 'Please enter your email/mobile and password.';
            render();
            return;
          }

          loginError = '';
          onLoginSuccess();
        });
      }

      const switchBtn = document.getElementById('switch-to-register');
      if (switchBtn) {
        switchBtn.addEventListener('click', (e) => {
          e.preventDefault();
          isRegistering = true;
          render();
        });
      }

      const googleBtn = document.getElementById('google-signin-btn');
      if (googleBtn) {
        googleBtn.addEventListener('click', () => {
          onLoginSuccess();
        });
      }

      const adminBtn = document.getElementById('admin-login-btn');
      if (adminBtn) {
        adminBtn.addEventListener('click', () => {
          onAdminLogin();
        });
      }

      const togglePwd = document.getElementById('toggle-pwd');
      if (togglePwd) {
        togglePwd.addEventListener('click', () => {
          const pwdInput = document.getElementById('login-password');
          if (pwdInput.type === 'password') {
            pwdInput.type = 'text';
            togglePwd.textContent = 'Hide';
          } else {
            pwdInput.type = 'password';
            togglePwd.textContent = 'Show';
          }
        });
      }
    } else {
      const registerForm = document.getElementById('register-form');
      if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const confirmInput = document.getElementById('reg-confirm');
          if (document.getElementById('reg-password').value !== confirmInput.value) {
            confirmInput.setCustomValidity('Passwords do not match.');
            confirmInput.reportValidity();
            confirmInput.addEventListener('input', () => confirmInput.setCustomValidity(''), { once: true });
            return;
          }
          alert('Registration successful! Welcome to SAKYIX.');
          onLoginSuccess();
        });
      }

      const switchLogin = document.getElementById('switch-to-login');
      if (switchLogin) {
        switchLogin.addEventListener('click', (e) => {
          e.preventDefault();
          isRegistering = false;
          render();
        });
      }

      const typeButtons = container.querySelectorAll('[data-type]');
      typeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          selectedAccountType = btn.getAttribute('data-type');
          render();
        });
      });
    }
  }

  render();
}
