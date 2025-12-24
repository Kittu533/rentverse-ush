// Main Application Logic for Property Finder

// Navigation functions
function navigateTo(page) {
  window.location.href = page;
}

function goBack() {
  window.history.back();
}

// Check authentication status
function checkAuth() {
  const token = localStorage.getItem('auth_token');
  return !!token;
}

// Redirect to login if not authenticated
function requireAuth() {
  if (!checkAuth()) {
    navigateTo('../pages/login.html');
    return false;
  }
  return true;
}

// Initialize bottom navigation active state
function initBottomNav(activeTab) {
  const tabs = document.querySelectorAll('.bottom-nav-item');
  tabs.forEach(tab => {
    const tabName = tab.dataset.tab;
    if (tabName === activeTab) {
      tab.classList.add('text-primary-500');
      tab.classList.remove('text-gray-400');
    } else {
      tab.classList.remove('text-primary-500');
      tab.classList.add('text-gray-400');
    }
  });
}

// Show toast notification
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  }[type] || 'bg-gray-500';

  toast.className = `fixed bottom-20 left-4 right-4 ${bgColor} text-white px-4 py-3 rounded-lg shadow-lg toast-animate z-50 flex items-center gap-2`;
  
  const icon = {
    success: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>',
    error: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>',
    warning: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
    info: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  }[type] || '';

  toast.innerHTML = `${icon}<span>${message}</span>`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Show loading spinner
function showLoading() {
  const loader = document.createElement('div');
  loader.id = 'global-loader';
  loader.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
  loader.innerHTML = '<div class="animate-spin w-12 h-12 border-4 border-white/30 border-t-white rounded-full"></div>';
  document.body.appendChild(loader);
}

// Hide loading spinner
function hideLoading() {
  const loader = document.getElementById('global-loader');
  if (loader) loader.remove();
}

// Debounce function for search
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

console.log('Property Finder App initialized');
