# UNC SEASA Website

A modern, responsive website for the Southeast Asian Student Association (SEASA) at the University of North Carolina.

## Features

### 🏠 **Homepage**
- Hero section with compelling call-to-action
- Modern gradient background design
- Responsive navigation with smooth scrolling

### 📅 **Events Calendar**
- Interactive monthly calendar view
- Event highlighting on dates with scheduled events
- Featured events section with detailed information
- Calendar navigation (previous/next month)

### 🖼️ **Event Gallery**
- Grid layout showcasing previous events
- Hover effects and animations
- Placeholder for future image integration
- Responsive design for all screen sizes

### 💝 **Donation System**
- Comprehensive donation form
- Quick donation amount buttons ($25, $50, $100, $250)
- Donation levels with descriptions
- Form validation and success notifications

### 📱 **Responsive Design**
- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized layouts for tablets and desktops
- Touch-friendly interface elements

### 🎨 **Modern UI/UX**
- Clean, professional design
- Smooth animations and transitions
- Accessibility features (ARIA labels, semantic HTML)
- Cross-browser compatibility

## File Structure

```
seasa/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Setup Instructions

1. **Download/Clone** the project files to your local machine
2. **Open** `index.html` in a web browser
3. **No additional setup required** - the website runs entirely in the browser

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding Events
To add new events to the calendar, edit the `events` array in `script.js`:

```javascript
const events = [
    { 
        date: '2024-12-15', 
        title: 'SEASA Cultural Night', 
        time: '7:00 PM - 10:00 PM', 
        location: 'Student Union Great Hall' 
    },
    // Add more events here...
];
```

### Changing Colors
The primary color scheme can be modified in `styles.css`:
- Primary color: `#e74c3c` (red)
- Secondary color: `#667eea` (blue)
- Background gradients can be adjusted in the hero section

### Adding Images
Replace the placeholder gallery items in `index.html` with actual images:

```html
<div class="gallery-item">
    <img src="path/to/your/image.jpg" alt="Event description">
</div>
```

## Features in Detail

### Calendar Functionality
- **Dynamic Generation**: Calendar is generated based on current month/year
- **Event Highlighting**: Dates with events are highlighted in red
- **Today Indicator**: Current date is highlighted with a border
- **Navigation**: Previous/next month buttons with smooth transitions

### Donation System
- **Form Validation**: Required fields and email format validation
- **Quick Amounts**: Pre-set donation amounts for convenience
- **Success Notifications**: User feedback after form submission
- **Responsive Design**: Works on all device sizes

### Mobile Navigation
- **Hamburger Menu**: Collapsible navigation for mobile devices
- **Smooth Scrolling**: Animated scrolling to page sections
- **Touch Optimized**: Large touch targets for mobile users

## Future Enhancements

- [ ] **Image Gallery**: Lightbox functionality for event photos
- [ ] **Event Management**: Admin panel for adding/editing events
- [ ] **Payment Integration**: Real payment processing for donations
- [ ] **Newsletter Signup**: Email subscription functionality
- [ ] **Social Media Integration**: Live social media feeds
- [ ] **Multi-language Support**: Support for Southeast Asian languages

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icons and visual elements
- **Google Fonts**: Inter font family

### Performance Features
- **Optimized Images**: Placeholder system for future image optimization
- **Minimal Dependencies**: Only essential external resources
- **Fast Loading**: Lightweight codebase
- **Progressive Enhancement**: Works without JavaScript

## Contact & Support

For questions or support regarding this website:
- **Email**: seasa@unc.edu
- **Phone**: (919) 555-0123

## License

This project is created for UNC SEASA. All rights reserved.

---

**Built with ❤️ for the Southeast Asian Student Association at UNC** 