// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    hamburger.setAttribute('title', isOpen ? 'Close menu' : 'Open menu');
});

// Keyboard support for hamburger button
hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hamburger.click();
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
    hamburger.setAttribute('title', 'Open menu');
}));

// Smooth scrolling for navigation links (respects reduced motion)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        }
    });
});

// Calendar functionality
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Sample events data (in a real application, this would come from a database)
const events = [
    { date: '2024-12-15', title: 'SEASA Cultural Night', time: '7:00 PM - 10:00 PM', location: 'Student Union Great Hall' },
    { date: '2024-12-20', title: 'Holiday Potluck', time: '6:00 PM - 9:00 PM', location: 'SEASA Lounge' },
    { date: '2024-12-28', title: 'New Year\'s Gathering', time: '8:00 PM - 12:00 AM', location: 'Campus Center' },
    { date: '2025-01-15', title: 'Spring Semester Welcome', time: '5:00 PM - 7:00 PM', location: 'SEASA Lounge' },
    { date: '2025-01-25', title: 'Cultural Workshop', time: '2:00 PM - 4:00 PM', location: 'Student Union' },
    { date: '2025-02-10', title: 'Lunar New Year Celebration', time: '6:00 PM - 9:00 PM', location: 'Great Hall' }
];

function generateCalendar(month, year) {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDay = firstDay.getDay();
    const monthLength = lastDay.getDate();
    
    const calendarDates = document.getElementById('calendarDates');
    const currentMonthElement = document.getElementById('currentMonth');
    
    // Update month/year display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    currentMonthElement.textContent = `${monthNames[month]} ${year}`;
    
    // Clear previous calendar
    calendarDates.innerHTML = '';
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-date other-month';
        calendarDates.appendChild(emptyDay);
    }
    
    // Add days of the month
    for (let day = 1; day <= monthLength; day++) {
        const dateElement = document.createElement('div');
        dateElement.className = 'calendar-date';
        dateElement.textContent = day;
        
        // Check if this date has an event
        const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayEvents = events.filter(event => event.date === dateString);
        const hasEvent = dayEvents.length > 0;
        
        if (hasEvent) {
            dateElement.classList.add('has-event');
            dateElement.title = dayEvents.map(e => e.title).join(', ');
            dateElement.addEventListener('click', () => openEventModal(dayEvents, dateString));
            dateElement.setAttribute('role', 'button');
            dateElement.tabIndex = 0;
            dateElement.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openEventModal(dayEvents, dateString);
                }
            });
        }
        
        // Highlight today
        if (day === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()) {
            dateElement.style.border = '2px solid #e74c3c';
        }
        
        calendarDates.appendChild(dateElement);
    }
}

// Calendar navigation
document.getElementById('prevMonth').addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    generateCalendar(currentMonth, currentYear);
});

document.getElementById('nextMonth').addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    generateCalendar(currentMonth, currentYear);
});

// Initialize calendar
generateCalendar(currentMonth, currentYear);

// Add-to-calendar utilities
function toGoogleCalendarUrl({ title, details, location, start, end }) {
    const base = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
    const params = new URLSearchParams({
        text: title,
        details,
        location,
        dates: `${start}/${end}`
    });
    return `${base}&${params.toString()}`;
}

function toICS({ title, details, location, startISO, endISO }) {
    const pad = (n) => String(n).padStart(2, '0');
    const formatICS = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth()+1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
    const dtStart = formatICS(new Date(startISO));
    const dtEnd = formatICS(new Date(endISO));
    const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//UNC SEASA//EN',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        `SUMMARY:${title}`,
        `DESCRIPTION:${details}`,
        `LOCATION:${location}`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\r\n');
    return `data:text/calendar;charset=utf8,${encodeURIComponent(ics)}`;
}

function createEventActions(container, eventObj, dateStr) {
    const actions = document.createElement('div');
    actions.className = 'event-action-buttons';
    actions.style.cssText = 'display:flex;gap:.5rem;margin-top:.75rem;flex-wrap:wrap;';

    // Parse start/end from event time (fallback to 1 hour)
    const [y,m,d] = dateStr.split('-').map(Number);
    const start = new Date(y, m-1, d, 18, 0); // default 6pm if unknown
    const end = new Date(start.getTime() + 60*60*1000);

    const googleUrl = toGoogleCalendarUrl({
        title: eventObj.title,
        details: eventObj.title,
        location: eventObj.location || 'UNC Campus',
        start: start.toISOString().replace(/[-:]|\.\d{3}/g, ''),
        end: end.toISOString().replace(/[-:]|\.\d{3}/g, '')
    });

    const icsUrl = toICS({
        title: eventObj.title,
        details: eventObj.title,
        location: eventObj.location || 'UNC Campus',
        startISO: start.toISOString(),
        endISO: end.toISOString()
    });

    const gBtn = document.createElement('a');
    gBtn.href = googleUrl;
    gBtn.target = '_blank';
    gBtn.rel = 'noopener';
    gBtn.className = 'btn btn-secondary';
    gBtn.textContent = 'Add to Google';

    const icsBtn = document.createElement('a');
    icsBtn.href = icsUrl;
    icsBtn.download = `${eventObj.title.replace(/\s+/g,'-')}.ics`;
    icsBtn.className = 'btn btn-primary';
    icsBtn.textContent = 'Download .ics';

    actions.appendChild(gBtn);
    actions.appendChild(icsBtn);
    container.appendChild(actions);
}

// Enhance featured events with actions
document.querySelectorAll('.event-card').forEach(card => {
    const title = card.querySelector('h4')?.textContent?.trim();
    const location = card.querySelector('.event-location')?.textContent?.replace(/^.*\s/, '').trim();
    const actionsContainer = card.querySelector('.event-actions');
    if (title && actionsContainer) {
        const today = new Date();
        const dateStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
        createEventActions(actionsContainer, { title, location }, dateStr);
    }
});

// Modal for calendar day events
function openEventModal(dayEvents, dateString) {
    const existing = document.querySelector('.modal-backdrop');
    if (existing) existing.remove();

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:2000;padding:1rem;';

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.cssText = 'background:#fff;border-radius:12px;max-width:560px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.2);overflow:hidden;';

    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;background:#e74c3c;color:#fff;padding:1rem 1.25rem;';
    const h = document.createElement('h4');
    h.textContent = `Events on ${dateString}`;
    const close = document.createElement('button');
    close.setAttribute('aria-label','Close');
    close.textContent = '×';
    close.style.cssText = 'background:none;border:none;color:#fff;font-size:1.5rem;cursor:pointer;';
    close.addEventListener('click', () => backdrop.remove());
    header.appendChild(h); header.appendChild(close);

    const body = document.createElement('div');
    body.style.cssText = 'padding:1rem 1.25rem;display:flex;flex-direction:column;gap:.75rem;';

    dayEvents.forEach(evt => {
        const item = document.createElement('div');
        item.style.cssText = 'border:1px solid #eee;border-radius:8px;padding:.75rem 1rem;';
        const t = document.createElement('div');
        t.style.cssText = 'font-weight:700;margin-bottom:.25rem;color:#333;';
        t.textContent = evt.title;
        const meta = document.createElement('div');
        meta.style.cssText = 'color:#666;font-size:.95rem;';
        meta.textContent = `${evt.time || ''} ${evt.location ? '• ' + evt.location : ''}`.trim();
        item.appendChild(t); item.appendChild(meta);

        // Actions
        const actions = document.createElement('div');
        actions.style.cssText = 'margin-top:.5rem;';
        createEventActions(actions, evt, dateString);
        item.appendChild(actions);
        body.appendChild(item);
    });

    modal.appendChild(header);
    modal.appendChild(body);
    backdrop.appendChild(modal);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.remove(); });
    document.body.appendChild(backdrop);
}
// Donation form handling
document.getElementById('donationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const amount = formData.get('amount');
    const message = formData.get('message');
    
    // In a real application, this would send the data to a server
    // For now, we'll show a success message
    showNotification('Thank you for your donation! We appreciate your support of SEASA.', 'success');
    
    // Reset form
    this.reset();
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .notification-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.event-card, .gallery-item, .level-card, .mission, .vision');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Gallery lightbox functionality (placeholder for future implementation)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        // In a real implementation, this would open a lightbox with the full image
        showNotification('Gallery feature coming soon!', 'info');
    });
});

// Quick donation amount buttons
function createQuickDonationButtons() {
    const amountInput = document.getElementById('amount');
    const quickAmounts = [25, 50, 100, 250];
    
    const quickButtonsContainer = document.createElement('div');
    quickButtonsContainer.className = 'quick-amounts';
    quickButtonsContainer.style.cssText = `
        display: flex;
        gap: 0.5rem;
        margin-top: 0.5rem;
        flex-wrap: wrap;
    `;
    
    quickAmounts.forEach(amount => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = `$${amount}`;
        button.style.cssText = `
            padding: 0.5rem 1rem;
            border: 2px solid #e74c3c;
            background: white;
            color: #e74c3c;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 0.9rem;
        `;
        
        button.addEventListener('mouseenter', () => {
            button.style.background = '#e74c3c';
            button.style.color = 'white';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.background = 'white';
            button.style.color = '#e74c3c';
        });
        
        button.addEventListener('click', () => {
            amountInput.value = amount;
        });
        
        quickButtonsContainer.appendChild(button);
    });
    
    amountInput.parentNode.appendChild(quickButtonsContainer);
}

// Initialize quick donation buttons
document.addEventListener('DOMContentLoaded', createQuickDonationButtons); 