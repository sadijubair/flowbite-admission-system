# PBCCHS - Student Admission System

## Overview
A modern student admission system for Purba Bakalia City Corporation High School (PBCCHS) built with Flowbite CSS framework and designed for easy conversion to Laravel.

## Features
- 📱 **Responsive Design**: Mobile-first approach using Flowbite/Tailwind CSS
- 🎨 **Modern UI**: Clean, professional interface with Bengali language support
- 📝 **Comprehensive Form**: Multi-step student application form
- 🖼️ **Photo Upload**: Student photo upload with validation
- 📍 **Address Management**: Detailed present and permanent address collection
- ✅ **Form Validation**: Client-side validation with visual feedback
- 🏫 **Educational Details**: Class selection and previous school information

## Current Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript
- **CSS Framework**: Flowbite + Tailwind CSS
- **Icons**: Bootstrap Icons, Heroicons
- **Fonts**: Kalpurush (Bengali), Source Sans Pro
- **JavaScript**: Vanilla JS with custom utilities

## Project Structure
```
pbcchs/
├── assets/
│   ├── css/
│   │   └── flowbite/          # Flowbite CSS files
│   ├── images/                # Project images
│   └── js/
│       ├── flowbite/          # Flowbite JavaScript
│       └── SwiftNumeric.js    # Custom utilities
├── index.html                 # Main application
├── student-application.js     # Application logic
└── README.md
```

## Installation & Setup

### Prerequisites
- Web server (Apache, Nginx, or local development server)
- Modern web browser with JavaScript enabled

### Quick Start
1. Clone the repository:
   ```bash
   git clone https://github.com/mohammadsadi63/pbcchs.git
   cd pbcchs
   ```

2. Serve the files using a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. Open your browser and navigate to `http://localhost:8000`

## Form Fields
- **Personal Information**: Name, Date of Birth, Birth Registration Number, Gender
- **Contact Details**: Mobile number with confirmation
- **Family Information**: Father, Mother, and Guardian details with NID numbers
- **Educational Details**: Class selection and previous school information
- **Address Information**: Present and permanent addresses with division/district/thana
- **Photo Upload**: Student photograph with size validation
- **Agreement**: Terms and conditions acceptance

## Features in Detail

### Address Management
- Hierarchical address selection (Division → District → Thana)
- Separate present and permanent address collection
- Postal code support

### Photo Upload
- JPEG format requirement
- 300x300 pixel dimension requirement
- Maximum 100KB file size
- Real-time preview

### Form Validation
- Required field validation
- Format validation for dates and numbers
- Mobile number confirmation
- Real-time feedback

## Future Laravel Migration
This project is designed for easy migration to Laravel with the following planned features:
- Database integration with Eloquent ORM
- Admin dashboard for application management
- Student portal for application tracking
- PDF report generation
- Email notifications
- Multi-language support
- Advanced search and filtering

## Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact
- **School**: Purba Bakalia City Corporation High School
- **Email**: hm@pbcchs.edu.bd
- **Phone**: +880-1234-112233
- **Address**: 18 No Ward, Purba Bakalia, Miakhan Road, Infront of Anada Soap Factory, Bakalia, Chattogram - 4000

## Acknowledgments
- [Flowbite](https://flowbite.com/) for the UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Bootstrap Icons](https://icons.getbootstrap.com/) for the icon set
- [Kalpurush Font](https://fonts.maateen.me/kalpurush/) for Bengali typography

---
**Note**: This is the initial HTML/CSS version. Laravel conversion is planned for enhanced functionality and backend integration.
