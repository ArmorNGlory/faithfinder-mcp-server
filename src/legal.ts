/**
 * Dedicated Support, Privacy Policy, and Terms of Service HTML pages
 * for the FaithFinder MCP Server & ChatGPT Plugin.
 */

const EFFECTIVE_DATE = "November 28, 2026";
const SUPPORT_EMAIL = "customersupport@armornglory.com";
const SITE_URL = "https://faithfinder.armornglory.com";

function renderPage(title: string, description: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} — FaithFinder by Armor &amp; Glory</title>
  <meta name="description" content="${description}" />
  <style>
    :root { color-scheme: light; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      max-width: 760px;
      margin: 40px auto;
      padding: 0 20px 60px;
      line-height: 1.65;
      color: #1f2937;
      background: #ffffff;
    }
    header { border-bottom: 1px solid #e5e7eb; padding-bottom: 16px; margin-bottom: 28px; }
    h1 { font-size: 1.85rem; margin: 0 0 6px; color: #111827; }
    h2 { font-size: 1.2rem; margin-top: 28px; color: #111827; }
    p, li { font-size: 1rem; }
    .meta { color: #6b7280; font-size: 0.92rem; margin: 0; }
    .nav { margin-top: 12px; font-size: 0.92rem; }
    .nav a { color: #1d4ed8; text-decoration: none; margin-right: 16px; }
    .nav a:hover { text-decoration: underline; }
    .box { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px 18px; margin: 18px 0; }
    a { color: #1d4ed8; }
    footer { margin-top: 44px; padding-top: 16px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 0.9rem; }
  </style>
</head>
<body>
  <header>
    <h1>${title}</h1>
    <p class="meta">FaithFinder MCP &amp; ChatGPT Plugin &middot; Published by Armor &amp; Glory (United States) &middot; Effective ${EFFECTIVE_DATE}</p>
    <nav class="nav" aria-label="Legal and support navigation">
      <a href="/support">Support</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/terms">Terms of Service</a>
      <a href="${SITE_URL}/search/" rel="noopener">FaithFinder Web Directory</a>
    </nav>
  </header>
  <main>
    ${bodyHtml}
  </main>
  <footer>
    &copy; 2026 Armor &amp; Glory &middot; United States &middot; Support: <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
  </footer>
</body>
</html>`;
}

export function renderSupportPage(churchCountLabel: string): string {
  return renderPage(
    "FaithFinder Support",
    "Support and troubleshooting for the FaithFinder church discovery MCP and ChatGPT plugin.",
    `
    <div class="box">
      <strong>Need help with FaithFinder in ChatGPT or another AI assistant?</strong><br />
      Email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> with a brief description of the issue, the city or church involved (if applicable), and what happened. Please do not send passwords, payment details, or sensitive personal information.
    </div>

    <h2>What FaithFinder Does</h2>
    <p>FaithFinder helps people in the United States discover Christian churches and community across ${churchCountLabel} churches in all 50 states and Washington, D.C. Inside ChatGPT, it provides six read-only discovery tools (<code>find_churches</code>, <code>get_church_details</code>, <code>church_match_quiz</code>, <code>list_church_coverage</code>, <code>search</code>, and <code>fetch</code>) returning church profiles, denominations, worship styles, ministries, websites, sermon channels, and links to explore further on <a href="${SITE_URL}/search/" rel="noopener">faithfinder.armornglory.com</a>.</p>

    <h2>Common Requests</h2>
    <ul>
      <li><strong>Update or correct a church listing:</strong> Email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> with the church name, city/state, and official church website URL.</li>
      <li><strong>Request listing removal:</strong> Church leaders may email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> from an official church domain or include verification details to request removal or edits.</li>
      <li><strong>Report a broken link or connection error:</strong> Share the church profile link or error message and we will investigate promptly.</li>
    </ul>

    <h2>Service Scope &amp; Pricing</h2>
    <p>FaithFinder is completely free to use and does not collect payments, require user accounts, or sell products inside the plugin. Always confirm current service times, childcare availability, and accessibility directly with each church before visiting.</p>
    `
  );
}

export function renderPrivacyPage(churchCountLabel: string): string {
  return renderPage(
    "FaithFinder Privacy Policy",
    "Privacy Policy for the FaithFinder church discovery MCP server and ChatGPT plugin.",
    `
    <p>This Privacy Policy explains how <strong>Armor &amp; Glory</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information when you use the <strong>FaithFinder</strong> MCP server and ChatGPT plugin (the &ldquo;Plugin&rdquo;). The Plugin is intended for users in the United States.</p>

    <h2>1. Information Processed by the Plugin</h2>
    <ul>
      <li><strong>No account or login required:</strong> The Plugin is read-only and does not ask for your name, email address, phone number, password, or payment information.</li>
      <li><strong>Search parameters:</strong> When you ask ChatGPT to find churches, ChatGPT sends tool parameters you or the assistant provide (such as a city, state, ZIP code, denomination, worship style, kids-ministry filter, or church name) to our MCP endpoint so we can search our bundled directory of ${churchCountLabel} US churches and return matching results in memory.</li>
      <li><strong>No raw query storage in application logs:</strong> Our MCP server does not save user profiles and does not write your raw search queries, church names, cities, or religious-preference inputs to application logs or databases. Application telemetry is limited to non-identifying aggregate counts (for example, number of results returned) and technical error messages.</li>
      <li><strong>Hosting &amp; network infrastructure logs:</strong> The Plugin is hosted on Render (United States). Like standard web servers, the hosting platform and edge network transiently process standard HTTP request metadata (such as IP address, request timestamp, HTTP path, and status code) for security, abuse prevention, and uptime monitoring under their standard operational retention policies.</li>
    </ul>

    <h2>2. How Information Is Used</h2>
    <p>Tool inputs are used solely in real time to return relevant church directory listings, coverage counts, or conversational church-match quiz questions back to ChatGPT. We do not sell personal information, do not build advertising profiles, and do not use Plugin requests to send marketing messages.</p>

    <h2>3. Support Emails</h2>
    <p>If you contact <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>, we use your email address and message only to respond to your support request or update a church listing, and retain correspondence only as long as needed to resolve the request or meet legal obligations.</p>

    <h2>4. Third-Party Websites &amp; Platforms</h2>
    <ul>
      <li><strong>ChatGPT / OpenAI:</strong> Your conversation with ChatGPT is governed by OpenAI&rsquo;s privacy policy and account settings.</li>
      <li><strong>External links:</strong> Plugin responses link to <a href="${SITE_URL}" rel="noopener">faithfinder.armornglory.com</a> as well as independent church websites and YouTube channels. Once you open an external link, that site&rsquo;s own privacy policy applies.</li>
    </ul>

    <h2>5. Children&rsquo;s Privacy</h2>
    <p>The Plugin is a general-audience directory tool and is not directed to children under 13. We do not knowingly collect personal information from children.</p>

    <h2>6. Your Rights &amp; Contact</h2>
    <p>Because the Plugin does not maintain user accounts or store search histories, we generally do not hold personal data tied to your identity. To ask a privacy question or request deletion of any support email you sent us, contact <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>

    <h2>7. Updates to This Policy</h2>
    <p>We may update this policy as the Plugin evolves. The effective date at the top of this page reflects the most recent revision.</p>
    `
  );
}

export function renderTermsPage(churchCountLabel: string): string {
  return renderPage(
    "FaithFinder Terms of Service",
    "Terms of Service for the FaithFinder church discovery MCP server and ChatGPT plugin.",
    `
    <p>These Terms of Service govern your use of the <strong>FaithFinder</strong> MCP server and ChatGPT plugin (the &ldquo;Plugin&rdquo;), published by <strong>Armor &amp; Glory</strong> in the United States. By using the Plugin, you agree to these terms.</p>

    <h2>1. Description of Service</h2>
    <p>FaithFinder is a free, read-only church discovery tool covering ${churchCountLabel} Christian churches in the United States. It returns bundled directory information (such as church name, city/state, denomination, worship style, ministries, official website, sermon links, and FaithFinder profile links) and conversational church-fit guidance. The Plugin does not process payments, enroll users in church programs, or make reservations.</p>

    <h2>2. Directory Accuracy &amp; Independent Churches</h2>
    <p>FaithFinder is an independent directory and is not affiliated with, endorsed by, or responsible for the churches listed. Directory records are compiled from public sources and updated periodically rather than in real time. Service times, beliefs, leadership, kids ministries, and accessibility can change without notice—please confirm important details directly with each church before visiting.</p>

    <h2>3. Acceptable Use</h2>
    <p>You agree not to abuse, scrape at excessive automated volume, disrupt, or attempt unauthorized access to the Plugin or its hosting infrastructure.</p>

    <h2>4. External Websites</h2>
    <p>Links to <a href="${SITE_URL}" rel="noopener">faithfinder.armornglory.com</a> and third-party church websites or media channels are provided for convenience. Third-party websites are governed by their own terms and policies.</p>

    <h2>5. Disclaimer &amp; Limitation of Liability</h2>
    <p>The Plugin is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind, express or implied, including accuracy, completeness, availability, or fitness for a particular purpose. To the fullest extent permitted by applicable US law, Armor &amp; Glory is not liable for indirect, incidental, consequential, or special damages arising from your use of the Plugin or reliance on directory listings.</p>

    <h2>6. Changes &amp; Availability</h2>
    <p>We may modify, update, suspend, or discontinue the Plugin or these Terms at any time. Continued use after updates constitutes acceptance of the revised Terms.</p>

    <h2>7. Contact</h2>
    <p>Questions about these Terms or church listings may be sent to <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>, or visit our <a href="/support">Support page</a>.</p>
    `
  );
}
