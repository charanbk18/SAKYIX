/**
 * SAKYIX Main Application Entry Point
 * Manages state, auth flow, welcome screen, dashboard, and logout thank-you screen.
 */

import { renderAuth } from './components/auth.js';
import { renderWelcomeScreen } from './components/welcomeScreen.js';
import { renderThankYouScreen } from './components/thankYouScreen.js';
import { renderSidebar } from './components/sidebar.js';
import { renderTopNav } from './components/topnav.js';
import { renderDashboard } from './components/dashboard.js';
import { renderDiscover } from './components/discover.js';
import { renderProfileDetails } from './components/profileDetails.js';
import { renderCommunities } from './components/communities.js';
import { renderMessaging } from './components/messaging.js';
import { renderColleges } from './components/colleges.js';
import { renderMentors } from './components/mentors.js';
import { renderAiAssistant } from './components/aiAssistant.js';
import { renderAdminPanel } from './components/admin/adminPanel.js';
import { renderComingSoon } from './components/comingSoon.js';
import './data/profileStore.js';
import { sidebarItems, studentsList } from './data/mockData.js';

class SakyixApp {
  constructor() {
    this.authState = 'login'; // 'login', 'welcome', 'app', 'thankyou'
    this.activePage = 'dashboard';
    this.selectedStudentId = null;
    this.isAdminRole = false;
    this.isDark = false;

    this.init();
  }

  init() {
    window.addEventListener('profile-updated', () => this.renderTopNavContainer());
    this.render();
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    if (this.isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    this.renderTopNavContainer();
  }

  navigateTo(pageId, extraParam = null) {
    if (pageId === 'logout') {
      this.authState = 'thankyou';
      this.isAdminRole = false;
      this.render();
      return;
    }
    this.activePage = pageId;
    this.selectedStudentId = pageId === 'profile_detail' ? extraParam : null;
    this.pageParam = extraParam;
    // The admin panel is a full-page layout, so entering or leaving it redraws everything.
    if (pageId === 'admin' || !document.getElementById('content-slot')) {
      this.render();
      return;
    }
    this.renderMainContent();
    this.renderSidebarContainer();
  }

  leaveAdmin() {
    // Someone who came straight from the Admin Portal button has not signed in as a user.
    if (this.userLoggedIn) { this.navigateTo('dashboard'); return; }
    this.authState = 'login';
    this.activePage = 'dashboard';
    this.render();
  }

  render() {
    const root = document.getElementById('root');
    if (!root) return;

    if (this.authState === 'login') {
      root.innerHTML = `<div id="auth-root"></div>`;
      renderAuth(
        document.getElementById('auth-root'), 
        () => {
          // Successful login -> show welcome screen
          this.authState = 'welcome';
          this.userLoggedIn = true;
          this.isAdminRole = false;
          this.render();
        },
        () => {
          // Admin login -> direct to admin panel
          this.authState = 'app';
          this.isAdminRole = false;
          this.userLoggedIn = false;
          this.activePage = 'admin';
          this.render();
        }
      );
      return;
    }

    if (this.authState === 'welcome') {
      root.innerHTML = `<div id="welcome-root"></div>`;
      renderWelcomeScreen(document.getElementById('welcome-root'), () => {
        this.authState = 'app';
        this.activePage = 'dashboard';
        this.render();
      });
      return;
    }

    if (this.authState === 'thankyou') {
      root.innerHTML = `<div id="thankyou-root"></div>`;
      renderThankYouScreen(document.getElementById('thankyou-root'), () => {
        this.authState = 'login';
        this.render();
      });
      return;
    }

    // If Admin Panel is requested
    if (this.activePage === 'admin') {
      root.innerHTML = `<div id="admin-root" style="width: 100%; min-height: 100vh;"></div>`;
      renderAdminPanel(
        document.getElementById('admin-root'), 
        this.isAdminRole, 
        (status) => {
          this.isAdminRole = status;
          this.render();
        },
        () => this.leaveAdmin()
      );
      return;
    }

    root.innerHTML = `
      <div class="app-layout">
        <div id="sidebar-slot"></div>
        <div class="main-wrapper">
          <div id="topnav-slot"></div>
          <div class="content-body" id="content-slot"></div>
        </div>
      </div>
    `;

    this.renderSidebarContainer();
    this.renderTopNavContainer();
    this.renderMainContent();
  }

  renderSidebarContainer() {
    const slot = document.getElementById('sidebar-slot');
    if (slot) {
      renderSidebar(slot, this.activePage, (id) => this.navigateTo(id));
    }
  }

  renderTopNavContainer() {
    const slot = document.getElementById('topnav-slot');
    if (slot) {
      renderTopNav(slot, () => this.toggleTheme(), this.isDark, (id, param) => this.navigateTo(id, param));
    }
  }

  renderMainContent() {
    const slot = document.getElementById('content-slot');
    if (!slot) return;
    const param = this.pageParam;
    this.pageParam = null;

    if (this.activePage === 'admin') {
      renderAdminPanel(
        slot, 
        this.isAdminRole, 
        (status) => {
          this.isAdminRole = status;
          this.render();
        },
        () => this.leaveAdmin()
      );
      return;
    }

    switch (this.activePage) {
      case 'dashboard':
        renderDashboard(slot, (id) => this.navigateTo(id));
        break;
      case 'discover':
        renderDiscover(slot, (id) => this.navigateTo('profile_detail', id), (id) => {
          const s = studentsList.find(x => x.id === id);
          this.navigateTo('messages', { name: s.name, role: `${s.course} • ${s.college}`, avatar: s.avatarText });
        }, param || {});
        break;
      case 'colleges':
        renderColleges(slot, (college) => this.navigateTo('discover', { college }));
        break;
      case 'medical_hub':
      case 'aiims_network':
      case 'community':
      case 'ask_question':
        renderCommunities(slot);
        break;
      case 'engineering_hub':
        renderCommunities(slot, 'engineering');
        break;
      case 'study_groups':
        renderCommunities(slot, 'study');
        break;
      case 'mentors':
        renderMentors(slot, (contact) => this.navigateTo('messages', contact));
        break;
      case 'messages':
        renderMessaging(slot, param);
        break;
      case 'ai_assistant':
        renderAiAssistant(slot);
        break;
      case 'profile':
      case 'profile_detail':
        renderProfileDetails(slot, this.selectedStudentId || 'currentUser', () => this.navigateTo('discover'));
        break;
      default:
        const matched = sidebarItems.find(i => i.id === this.activePage);
        const title = matched ? matched.label : 'Page';
        renderComingSoon(slot, title, () => this.navigateTo('dashboard'));
        break;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new SakyixApp();
});
