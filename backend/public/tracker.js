(function() {
  const BACKEND_URL = 'http://localhost:5000/api/events';

  function generateSessionId() {
    return 'sess_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
  }

  let sessionId = localStorage.getItem('analytics_session_id');
  if (!sessionId) {
    sessionId = generateSessionId();
    localStorage.setItem('analytics_session_id', sessionId);
  }

  const pageLoadTime = Date.now();
  let maxScrollDepth = 0;

  function sendEvent(eventType, extraData = {}) {
    const eventData = {
      session_id: sessionId,
      event_type: eventType,
      page_url: window.location.href,
      timestamp: new Date().toISOString(),
      ...extraData
    };

    fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(eventData),
      keepalive: true
    }).catch(err => console.error('Analytics tracking failed:', err));
  }

  sendEvent('page_view');

  document.addEventListener('click', (e) => {
    let target = e.target;
    while (target && target !== document.body && !['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) {
      target = target.parentElement;
    }
    
    if (!target || target === document.body) {
      target = e.target; 
    }

    let elementText = target.innerText || target.value || target.getAttribute('aria-label');
    
    if (!elementText || elementText.trim() === '') {
       elementText = target.id || target.name || target.className;
       if (!elementText && target.tagName === 'IMG') {
         elementText = target.alt;
       }
       if (typeof elementText !== 'string') {
         elementText = 'UNKNOWN_TARGET';
       }
    }

    elementText = elementText.toString().trim().replace(/\s+/g, ' ').substring(0, 50);
    
    let elementTag = target.tagName || 'UNKNOWN_TAG';

    sendEvent('click', {
      x_coordinate: e.pageX,
      y_coordinate: e.pageY,
      element_tag: elementTag,
      element_text: elementText
    });
  });

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) return;
    scrollTimeout = setTimeout(() => {
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (scrollHeight > 0) {
        const depth = Math.round((window.scrollY / scrollHeight) * 100);
        if (depth > maxScrollDepth) {
          maxScrollDepth = depth;
        }
      }
      scrollTimeout = null;
    }, 1000);
  });

  window.addEventListener('beforeunload', () => {
    const durationSec = Math.round((Date.now() - pageLoadTime) / 1000);
    sendEvent('page_leave', {
      duration: durationSec,
      scroll_depth: maxScrollDepth
    });
  });

})();
