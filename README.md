# 💒 James & Akaknksha Wedding Website

A beautiful, elegant, and fully responsive wedding website for James and Akaknksha's special day on **21st August 2027** at **Cragwood Hotel**.

![Wedding Date](https://img.shields.io/badge/Wedding%20Date-21st%20August%202027-B76E79)
![Status](https://img.shields.io/badge/Status-Active-success)

## ✨ Features

### 📱 Fully Responsive Design
- Mobile-first approach
- Optimised for all screen sizes (mobile, tablet, desktop)
- Touch-friendly navigation

### 🎨 Design Elements
- **Colour Palette**: Flowery pastel colours (Lavender, Peach, Mint, Rose Gold)
- **Typography**: Elegant serif headings (Playfair Display) with clean sans-serif body text (Lato)
- **Animations**: Smooth fade-in effects on scroll
- **Sticky Navigation**: Navigation bar becomes fixed on scroll

### 🎯 Key Sections

1. **Hero Section**
   - Beautiful welcome banner with names and wedding date
   - Live countdown timer to the wedding day
   - Stunning venue background image

2. **Our Story**
   - Interactive timeline of relationship milestones
   - Photo gallery showcasing your journey together
   - Engaging narrative format

3. **Event Details**
   - Ceremony information with timings
   - Reception details
   - Accommodation recommendations
   - Map placeholder for venue location

4. **RSVP Form**
   - Guest name and email collection
   - Attendance confirmation
   - Number of guests
   - Meal preferences (multiple options)
   - Dietary restrictions field
   - Song requests
   - Additional comments section
   - Integrated with Formspree for form submissions

5. **Photo Gallery**
   - Grid layout for engagement photos
   - Lightbox viewer with keyboard navigation
   - Smooth transitions and hover effects
   - Placeholder images (8 photos)

6. **Wedding Party**
   - Bridesmaids section (4 members)
   - Groomsmen section (4 members)
   - Individual profile cards with photos and roles

7. **Travel & Accommodations**
   - Hotel recommendations with distances
   - Getting there guide (car, train, air)
   - Local attractions and things to do
   - Helpful links and information

8. **FAQ Section**
   - Collapsible accordion-style questions
   - Covers dress code, parking, children, photography, gifts, and more
   - Keyboard accessible

## 🛠️ Technical Stack

- **HTML5**: Semantic markup with proper accessibility attributes
- **CSS3**: Modern flexbox and grid layouts with custom properties
- **Vanilla JavaScript**: No frameworks, pure ES6+
- **Google Fonts**: Playfair Display & Lato
- **Formspree**: Form handling (requires configuration)

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- A Formspree account (for RSVP form functionality)
- Git installed (for version control)

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/JamesHryb/My_Wedding_Website.git
   cd My_Wedding_Website
   ```

2. Open `index.html` in your browser:
   ```bash
   # On Windows
   start index.html

   # On Mac
   open index.html

   # On Linux
   xdg-open index.html
   ```

3. Or use a local development server:
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using PHP
   php -S localhost:8000

   # Using Node.js (with http-server package)
   npx http-server
   ```

## ⚙️ Configuration

### Formspree Setup

1. Create a free account at [Formspree.io](https://formspree.io/)
2. Create a new form and get your form endpoint
3. Update the form action in `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Customisation

#### Update Wedding Details
Edit `index.html` and `script.js` to customise:
- Names
- Wedding date (line 20 in `script.js`)
- Venue information
- Timeline milestones
- Wedding party names and roles
- Hotel recommendations
- FAQ answers

#### Change Colours
Update CSS custom properties in `style.css`:
```css
:root {
    --lavender: #E6E6FA;
    --peach: #FFE5B4;
    --mint: #F0FFF0;
    --rose-gold: #B76E79;
    --cream: #FAF9F6;
    --soft-grey: #4A4A4A;
}
```

#### Replace Placeholder Images
Replace all placeholder images with real photos:
1. Add your images to an `assets/images/` folder
2. Update image `src` attributes in `index.html`
3. Ensure images are optimised for web (compressed)

#### Add Google Maps
Replace the map placeholder in the Event Details section:
```html
<iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%"
    height="300"
    style="border:0;"
    allowfullscreen=""
    loading="lazy">
</iframe>
```

## 📂 Project Structure

```
Wedding/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with responsive design
├── script.js           # JavaScript for interactivity
├── README.md           # Project documentation
└── .gitignore          # Git ignore file
```

## 🎨 Design Decisions

### Colour Palette
- **Lavender (#E6E6FA)**: Soft, romantic, and elegant
- **Peach (#FFE5B4)**: Warm and inviting
- **Mint (#F0FFF0)**: Fresh and light
- **Rose Gold (#B76E79)**: Sophisticated accent colour
- **Cream (#FAF9F6)**: Clean background

### Typography
- **Playfair Display**: Classic serif font for headings, evoking elegance and romance
- **Lato**: Modern sans-serif for body text, ensuring readability

### User Experience
- Smooth scroll navigation for seamless section transitions
- Sticky navigation bar for easy access to all sections
- Mobile-first responsive design for optimal viewing on any device
- Accessibility features including ARIA labels, keyboard navigation, and focus states

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus visible states
- Alt text for all images
- Colour contrast ratios meeting WCAG AA standards
- Skip links for keyboard users
- Focus trap in lightbox modal

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: > 768px

## 🔒 SEO & Performance

- Meta tags for social sharing
- Optimised loading performance
- Semantic HTML for better search engine indexing
- Mobile-friendly design (Google Mobile-Friendly Test compatible)
- Fast page load times

## 📝 TODO / Future Enhancements

- [ ] Add real wedding photos
- [ ] Configure Formspree form endpoint
- [ ] Add Google Maps embed for venue
- [ ] Add registry links
- [ ] Create custom domain
- [ ] Add photo upload feature for guests
- [ ] Integrate with wedding registry APIs
- [ ] Add live streaming option (if needed)

## 🤝 Contributing

This is a personal wedding website, but if you'd like to use it as a template:
1. Fork the repository
2. Customise with your details
3. Deploy to your preferred hosting service

## 📄 Licence

© 2027 James & Akaknksha. All rights reserved.

This website is for personal use. Feel free to use the code as a template for your own wedding website.

## 🚀 Deployment

### GitHub Pages
1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Select main branch as source
4. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop the project folder to [Netlify](https://www.netlify.com/)
2. Or connect your GitHub repository
3. Automatic deployments on every push

### Vercel
1. Import your GitHub repository to [Vercel](https://vercel.com/)
2. Deploy with one click
3. Automatic HTTPS and custom domain support

## 📞 Support

For questions or issues with this template, please open an issue on GitHub.

---

Made with 💖 for our special day | 21st August 2027 | Cragwood Hotel
