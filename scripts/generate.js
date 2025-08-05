const puppeteer = require('puppeteer');
const fs = require('fs-extra');
const path = require('path');

class SocialMediaGenerator {
    constructor() {
        this.templatesDir = path.join(__dirname, '../templates');
        this.outputDir = path.join(__dirname, '../generated');
        this.configPath = path.join(__dirname, '../config.json');
    }

    async init() {
        // Ensure output directory exists
        await fs.ensureDir(this.outputDir);
        
        // Load configuration
        this.config = await this.loadConfig();
    }

    async loadConfig() {
        try {
            const configData = await fs.readFile(this.configPath, 'utf8');
            return JSON.parse(configData);
        } catch (error) {
            console.log('Config file not found, using defaults');
            return this.getDefaultConfig();
        }
    }

    getDefaultConfig() {
        return {
            company: {
                name: "SolarTech Solutions",
                phone: "(555) 123-SOLAR",
                website: "www.solartech.com",
                tagline: "Powering Your Future with Clean Energy"
            },
            posts: [
                {
                    headline: "Switch to Solar Today!",
                    primaryMessage: "Save thousands on your electricity bills",
                    secondaryMessage: "Join over 10,000 happy customers who made the switch to clean, renewable solar energy.",
                    benefit1: "Save up to 90% on electric bills",
                    benefit2: "Reduce carbon footprint",
                    benefit3: "Increase home value by 15%",
                    ctaText: "Get FREE Quote Today!"
                }
            ]
        };
    }

    async generatePost(postConfig, filename = 'solar-post.png') {
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        try {
            const page = await browser.newPage();
            
            // Set viewport for consistent rendering
            await page.setViewport({ width: 1200, height: 800 });
            
            // Read template
            const templatePath = path.join(this.templatesDir, 'solar-facebook-post.html');
            let htmlContent = await fs.readFile(templatePath, 'utf8');
            
            // Replace placeholders
            const replacements = {
                '{{HEADLINE}}': postConfig.headline,
                '{{PRIMARY_MESSAGE}}': postConfig.primaryMessage,
                '{{SECONDARY_MESSAGE}}': postConfig.secondaryMessage,
                '{{BENEFIT_1}}': postConfig.benefit1,
                '{{BENEFIT_2}}': postConfig.benefit2,
                '{{BENEFIT_3}}': postConfig.benefit3,
                '{{CTA_TEXT}}': postConfig.ctaText,
                '{{PHONE}}': this.config.company.phone,
                '{{WEBSITE}}': this.config.company.website,
                '{{COMPANY_NAME}}': this.config.company.name,
                '{{TAGLINE}}': this.config.company.tagline
            };

            for (const [placeholder, value] of Object.entries(replacements)) {
                htmlContent = htmlContent.replace(new RegExp(placeholder, 'g'), value);
            }

            // Set content and wait for fonts to load
            await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
            
            // Take screenshot
            const element = await page.$('.facebook-post');
            const outputPath = path.join(this.outputDir, filename);
            
            await element.screenshot({
                path: outputPath,
                type: 'png'
            });

            console.log(`✅ Generated: ${filename}`);
            return outputPath;

        } finally {
            await browser.close();
        }
    }

    async generateAll() {
        console.log('🚀 Starting social media post generation...');
        
        await this.init();
        
        const results = [];
        
        for (let i = 0; i < this.config.posts.length; i++) {
            const post = this.config.posts[i];
            const filename = `solar-post-${i + 1}.png`;
            
            try {
                const outputPath = await this.generatePost(post, filename);
                results.push({ success: true, file: filename, path: outputPath });
            } catch (error) {
                console.error(`❌ Error generating ${filename}:`, error.message);
                results.push({ success: false, file: filename, error: error.message });
            }
        }

        console.log('\n📊 Generation Summary:');
        results.forEach(result => {
            if (result.success) {
                console.log(`   ✅ ${result.file}`);
            } else {
                console.log(`   ❌ ${result.file} - ${result.error}`);
            }
        });

        return results;
    }
}

// Run if called directly
if (require.main === module) {
    const generator = new SocialMediaGenerator();
    generator.generateAll().catch(console.error);
}

module.exports = SocialMediaGenerator;