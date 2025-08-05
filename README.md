# Solar Social Media Automation

Automated generation of professional Facebook posts for solar companies using HTML templates and Puppeteer.

## 🚀 Features

- **HTML/CSS Templates**: Responsive, professional solar company post designs
- **Dynamic Content**: Easy customization via JSON configuration
- **Automated Generation**: GitHub Actions workflow for scheduled posting
- **High Quality Images**: PNG exports optimized for social media
- **Multiple Variants**: Generate different post styles and messages

## 📋 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/roweldencinares-git/social-media-automation.git
   cd social-media-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Customize your content**
   Edit `config.json` to update company details and post messages.

4. **Generate posts**
   ```bash
   npm run generate
   ```

Generated images will be saved in the `generated/` folder.

### Automated Workflow

The GitHub Actions workflow automatically generates posts:
- **On push**: When config.json or templates are updated
- **Weekly**: Every Monday at 9 AM UTC
- **Manual**: Using workflow_dispatch trigger

## ⚙️ Configuration

Edit `config.json` to customize your posts:

```json
{
  "company": {
    "name": "Your Solar Company",
    "phone": "(555) 123-4567",
    "website": "www.yourcompany.com",
    "tagline": "Your Company Tagline"
  },
  "posts": [
    {
      "headline": "Your Headline",
      "primaryMessage": "Main message",
      "secondaryMessage": "Supporting text",
      "benefit1": "First benefit",
      "benefit2": "Second benefit", 
      "benefit3": "Third benefit",
      "ctaText": "Call to Action"
    }
  ]
}
```

## 📁 Project Structure

```
├── templates/           # HTML templates
├── assets/             # CSS styles and assets
├── scripts/            # Generation scripts
├── generated/          # Output images (auto-created)
├── .github/workflows/  # GitHub Actions
├── config.json         # Content configuration
└── package.json        # Dependencies
```

## 🎨 Customization

### Templates
- Edit `templates/solar-facebook-post.html` for layout changes
- Modify `assets/styles.css` for styling updates
- Add new template variants for different post types

### Styling
- Professional solar company branding
- Responsive design for different screen sizes
- Animated elements and modern gradients
- Mobile-optimized layouts

## 🤖 Automation Features

- **Scheduled Generation**: Weekly automated post creation
- **Version Control**: Track changes to templates and config
- **Artifact Storage**: Generated images stored for 30 days
- **Commit Integration**: Auto-commit generated files (optional)

## 🛠️ Dependencies

- **puppeteer**: Headless browser for image generation
- **fs-extra**: Enhanced file system operations

## 📸 Output

Generated posts are:
- **Format**: PNG images
- **Size**: Optimized for Facebook (500px width)
- **Quality**: High-resolution for crisp display
- **Naming**: Sequential (solar-post-1.png, solar-post-2.png, etc.)

## 🔧 Development

To add new post templates:
1. Create new HTML file in `templates/`
2. Add corresponding CSS styles
3. Update generation script if needed
4. Test with `npm run generate`

## 📄 License

MIT License - feel free to use for your solar business!