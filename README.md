# Khader Ballout - Personal Portfolio Website

A modern, high-performance portfolio website built for **Khader Ballout** (DevOps & Cloud Engineer). The site showcases professional experience across enterprise cloud infrastructure (AWS & Azure), Kubernetes orchestration (CKA), security hardening (CompTIA Security+), academic achievements, peer-reviewed research, and Agentic AI operations.

The portfolio features a **Deep Midnight Blue & Electric Cyan Glow** aesthetic with glassmorphism, fluid micro-animations, and interactive DevOps widgets.

---

## 🌟 Technologies Used

- **Markup**: Semantic **HTML5** with OpenGraph metadata, accessibility attributes, and SEO optimization.
- **Styling**: **Vanilla CSS3**
  - Custom design tokens (CSS variables for colors, typography, elevations, and animations).
  - Modern layout engines (**CSS Grid** and **Flexbox**).
  - **Glassmorphism** (`backdrop-filter: blur(16px)` and translucent dark card borders).
  - Ambient glowing radial gradients, floating background orbs, and grid mesh overlay.
  - Comprehensive media queries for responsive layouts across mobile, tablet, and desktop screens.
- **Interactivity**: Modern **JavaScript (ES6+)**
  - Typewriter text effect rotating specializations in the hero.
  - Interactive DevOps Terminal simulator with tab switching (`CLI`, `Clusters`, `Agentic AI`).
  - Dynamic skill matrix filter buttons with smooth opacity/transform transitions.
  - One-click copy-to-clipboard for email, phone, and location with animated toast notification.
  - Scroll-reveal animations via `IntersectionObserver`.
  - Dynamic scroll-spy navigation and back-to-top button.
  - Printable / Save-as-PDF resume modal generator.
- **Typography**: Google Fonts — **Plus Jakarta Sans** (clean geometric sans) & **JetBrains Mono** (code/terminal accents).
- **Local Server**: Lightweight, zero-dependency Node.js HTTP server (`server.js`).

---

## 📁 Project Directory Structure

```text
khader-portfolio/
├── index.html              # Main HTML entry point containing all sections
├── css/style.css           # Design tokens, dark/light themes, components, responsive rules
├── js/main.js              # Terminal tabs, typing effects, filters, copy toast
├── favicon.svg, og-image.png, robots.txt   # Icon, social preview image, crawler rules
├── Khader_Ballout_CV.pdf   # CV served by the Download CV button
├── scripts/build.js        # Builds a deployable dist/ folder (minified CSS, public files only)
├── server.js               # Local-only Node static preview server (never deploy this)
└── README.md
```

---

## 🚀 Key Sections & Features

1. **Header & Navigation**: Sticky frosted-glass navbar with active status pill (*"Available for Roles"*), smooth anchor links, and mobile hamburger drawer.
2. **Hero Section**:
   - Headline and rotating typewriter specializations.
   - Core metrics ribbon (4+ Years Exp, 2 Industry Certs, 3.69 High Honors GPA, 1 Springer Paper).
   - **Interactive DevOps Terminal**:
     - Centered terminal title: `khader@k8s-prod-cluster: ~`.
     - Shell prompts (`khader@k8s-prod-cluster:~$`).
     - Engineering philosophy output and live simulated cluster commands.
     - Tab navigation to view **Multi-Cloud Status** and **Agentic AI Operations**.
3. **About Section**: Core competencies (Multi-Cloud, Zero-Trust Security, Observability, Agentic AI) alongside a personal snapshot card.
4. **Work Experience**: Interactive chronological timeline featuring:
   - **R365** *(Oct 2025 - Present)*: AWS, Azure, GitLab CI/CD, ArgoCD, Helm, OTel, Prometheus, Vault, Kagent AI.
   - **Nokia** *(Aug 2022 - Sep 2025)*: Nokia Container Services, Linux hardening, CIS benchmarks, cert-manager, OPA Gatekeeper.
   - **Gaza Sky Geeks** *(Apr 2023 - May 2023)*: Advanced Python, OOP, decorators, NumPy, pandas.
   - **Exalt Technologies** *(Jun 2021 - Aug 2021)*: Jenkins CI/CD automation, custom Ansible modules.
5. **Skills Matrix**: Filterable grid categorized by *Cloud & Kubernetes*, *CI/CD & GitOps*, *Security & Compliance*, *Observability & SRE*, and *Programming & AI*.
6. **Certifications**: Dedicated showcase cards for:
   - **CKA: Certified Kubernetes Administrator** (CNCF / Linux Foundation).
   - **CompTIA Security+** (CompTIA).
7. **Education & Publication**:
   - **Bethlehem University**: Bachelor of Software Engineering (Cum GPA: **3.69 / 4.00**, High Honors).
   - **Terra Sancta School**: High School / Al Enjaz (89.6%).
   - **Springer Nature Publication (2025)**: *LEADOW: An empowering indoor navigation system for individuals with visual impairments using Bluetooth beacons and audio guidance*.
8. **Contact Section**: One-click copy buttons for Email (`khader.ballout16@gmail.com`), Phone (`+970568198635`), and Location (`Bethlehem, Palestine`), and LinkedIn.

---

## 💻 How to Run Locally

### Option 1: Using the Included Node.js Server (Recommended)
Make sure you have Node.js installed, then run (the server only serves the public site files):
```bash
node server.js
```
Open your browser and navigate to:
```
http://localhost:3000/
```

### Option 2: Using Python
```bash
# Python 3
python -m http.server 3000
```
Then visit `http://localhost:3000/`.

### Option 3: Direct File Open
You can open `index.html` directly in any modern browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari) by double-clicking the file or via terminal:
```powershell
start index.html
```

---

## 🛠 Build for deployment

```bash
node scripts/build.js
```
Deploy the generated `dist/` folder. It contains only the public files (no `server.js` or docs). Before deploying, set the real site URL: add `og:url`, a canonical link and `sitemap.xml`, and make `og:image` / `twitter:image` absolute URLs.

---

## 🌐 Production Deployment Guide

Because the website is built with clean Vanilla HTML5, CSS3, and JavaScript, it has **zero build steps** and can be deployed instantly to any cloud or static hosting provider.

### 1. GitHub Pages (Free & Fastest)

1. Initialize git and commit your code:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   ```
2. Create a new GitHub repository (e.g. `khader-portfolio` or `khaderballout.github.io`).
3. Link your remote repository and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
4. In GitHub, navigate to **Settings** > **Pages**:
   - Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
   - Select the `main` branch and `/ (root)` folder.
   - Click **Save**. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

---

### 2. AWS (Amazon Web Services)

You can host the site using enterprise AWS architecture: **Amazon S3 + CloudFront CDN + Route 53 + ACM Certificate**:

#### Step A: S3 Static Website Hosting
1. Open the **Amazon S3** console and create a bucket (e.g., `khader-portfolio-site`).
2. Uncheck **Block all public access** (or keep it private and use CloudFront Origin Access Control / OAC).
3. Upload all files (`index.html`, `css/`, `js/`) to the root of the bucket:
   ```bash
   aws s3 sync . s3://khader-portfolio-site/ --exclude ".git/*" --exclude "server.js"
   ```
4. Under bucket **Properties**, enable **Static website hosting** and set the Index document to `index.html`.

#### Step B: CloudFront Distribution (Global Edge Caching & HTTPS)
1. Go to **CloudFront** and click **Create distribution**.
2. Set the **Origin domain** to your S3 bucket website endpoint.
3. Under **Viewer protocol policy**, select **Redirect HTTP to HTTPS**.
4. (Optional) Under **Custom SSL certificate**, attach an AWS Certificate Manager (ACM) certificate for your custom domain (e.g., `khader.dev`).
5. Set Default root object to `index.html`.
6. Deploy the distribution. You will receive a distribution domain name like `d123456abcdef8.cloudfront.net`.

#### Step C: Route 53 (Custom Domain)
1. Add an **A Record** with **Alias** pointing to your CloudFront distribution.

---

### 3. Microsoft Azure

#### Option A: Azure Static Web Apps (Recommended & Free Tier Available)
1. Push your code to GitHub.
2. In the **Azure Portal**, search for **Static Web Apps** and click **Create**.
3. Link your GitHub account and select your repository and `main` branch.
4. Under **Build Details**:
   - **Build Presets**: Custom
   - **App location**: `/`
   - **Api location**: (leave empty)
   - **Output location**: (leave empty or `.`)
5. Azure will generate a GitHub Actions workflow that automatically deploys on every push.

#### Option B: Azure Storage Account (Static Website) + Azure CDN
1. In Azure Portal, create a standard **Storage Account**.
2. In the storage account menu, select **Static website** and click **Enable**.
3. Set **Index document name** to `index.html`.
4. Upload all files into the `$web` container:
   ```bash
   az storage blob upload-batch -s . -d '$web' --account-name <your_storage_account>
   ```
5. (Optional) Configure **Azure Front Door** or **Azure CDN** in front of `$web` for custom domain and TLS/SSL certificate.

---

### 4. Containerized Deployment (Docker + Nginx + Kubernetes)

As a DevOps Engineer, you can also containerize the portfolio and deploy it via GitOps with ArgoCD:

#### Dockerfile
Create a `Dockerfile` in the project root:
```dockerfile
# Multi-stage lightweight Nginx web server
FROM nginx:alpine-slim

# Copy website files to default Nginx root
COPY . /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

# Run Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
```

#### Build & Run Container:
```bash
docker build -t khader-portfolio:v1 .
docker run -d -p 8080:80 --name portfolio khader-portfolio:v1
```

#### Kubernetes Deployment Manifest (`k8s/deployment.yaml`):
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: portfolio-deployment
  namespace: production
  labels:
    app: portfolio
spec:
  replicas: 2
  selector:
    matchLabels:
      app: portfolio
  template:
    metadata:
      labels:
        app: portfolio
    spec:
      containers:
      - name: portfolio
        image: <your-registry>/khader-portfolio:v1
        ports:
        - containerPort: 80
        resources:
          limits:
            cpu: "100m"
            memory: "128Mi"
          requests:
            cpu: "50m"
            memory: "64Mi"
---
apiVersion: v1
kind: Service
metadata:
  name: portfolio-service
  namespace: production
spec:
  type: ClusterIP
  selector:
    app: portfolio
  ports:
  - port: 80
    targetPort: 80
```

Deploy with kubectl or sync declaratively using **ArgoCD**:
```bash
kubectl apply -f k8s/deployment.yaml
```

---

## 👤 Author & Contact

**Khader Ballout** — DevOps & Cloud Engineer  
- 📍 **Location**: Bethlehem, Palestine  
- ✉️ **Email**: [khader.ballout16@gmail.com](mailto:khader.ballout16@gmail.com)  
- 📞 **Phone**: [+970 568 198 635](tel:+970568198635)  
- 📜 **Certifications**: Certified Kubernetes Administrator (CKA) | CompTIA Security+ | Aspire Leaders Program  
- 🎓 **Education**: Bethlehem University (B.S. Software Engineering, Cum GPA: 3.69 / 4.00)  

---

*© 2026 Khader Ballout. All rights reserved.*
