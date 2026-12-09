<div align="center">
  <img src="/gavel/public/icons/icon-512x512.png" alt="Gavel" title="Gavel" width="175" />
  <h1>Gavel</h1>
  <p><strong>The all-in-one platform for Assembly operations</strong></p>

  <p>
    <a href="#features">Features</a> &bull;
    <a href="#getting-started">Getting Started</a> &bull;
    <a href="#project-structure">Project Structure</a> &bull;
    <a href="#contributing">Contributing</a> &bull;
    <a href="#license">License</a>
  </p>

  <p>
    <img alt="GitHub Actions Workflow Status" src="https://img.shields.io/github/actions/workflow/status/thesouthpacific/gavel/firebase-hosting-merge.yml?label=merge%20build">
    <img alt="GitHub Actions Workflow Status" src="https://img.shields.io/github/actions/workflow/status/thesouthpacific/gavel/firebase-hosting-pull-request.yml?label=pull%20request%20build">
    <img alt="GitHub License" src="https://img.shields.io/github/license/thesouthpacific/gavel">
    <img alt="Website" src="https://img.shields.io/website?url=https%3A%2F%2Fgavel-tsp.web.app">

  </p>
</div>

<hr />

<h2 id="features">Features</h2>
<ul>
  <li><strong>Votes & Debates Tracker:</strong> Tracking votes and debates, holding their records in one streamlined location.</li>
  <li><strong>Legislators Tracker:</strong> Tracking legislators, holding key information about them and their contact.</li>
  <li><strong>Formatter Utility:</strong> A unified formatter for all Assembly posts and communications.</li>
  <li><strong>Progressive Web Application (PWA):</strong> Ability to work offline with the benefits of Progressive Web Applications (PWAs)</li>
  <li><strong>Modern Architecture:</strong> Fast, responsive, and designed for reliability across desktop and mobile devices.</li>
</ul>

<h2 id="getting-started">Getting Started</h2>

<h3>Prerequisites</h3>
<ul>
  <li>Node.js (v18 or higher recommended)</li>
  <li>npm</li>
  <li>Git</li>
</ul>

<h3>Installation</h3>
<ol>
  <li>
    <strong>Clone the repository:</strong>
    <pre><code>git clone https://github.com/your-username/gavel.git
cd gavel</code></pre>
  </li>
  <li>
    <strong>Install dependencies:</strong>
    <pre><code>npm install</code></pre>
  </li>
  <li>
    <strong>Configure environment variables:</strong>
    <pre><code>cp .env.example .env.development.local</code></pre>
    <p>Update <code>.env.development.local</code> with the instructions in <code>.env.example</code>.</p>
  </li>
  <li>
    <strong>Start the development server:</strong>
    <pre><code>npm run dev</code></pre>
  </li>
</ol>

<h2 id="project-structure">Project Structure</h2>
<pre><code>gavel/
├── public/
│   └── icons/          # Application icons and branding assets
├── src/
│   ├── components/     # Reusable UI components
│   ├── features/       # Specific features code
│   ├── interface/      # UI layouts, overlays and pages
│   ├── services/       # API and operational logic
│   └── utilities/      # Helper code for project
└── README.md</code></pre>

<h2 id="contributing">Contributing</h2>
<p>Contributions are welcome and appreciated. To contribute:</p>
<ol>
  <li>Fork the repository.</li>
  <li>Create a new feature branch (<code>git checkout -b feature/your-feature</code>).</li>
  <li>Commit your changes (<code>git commit -m "Add your feature"</code>).</li>
  <li>Push to the branch (<code>git push origin feature/your-feature</code>).</li>
  <li>Open a Pull Request.</li>
</ol>

<h2 id="license">License</h2>
<p>
  Distributed under the <strong>MIT License</strong>. See <code>LICENSE</code> for more information.
</p>
