<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = `${String(runtimeConfig.public.siteUrl).replace(/\\/+$/, "")}/privacy/qibla-locator`;
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Qibla Locator Privacy Policy | TARRA Soft";
const description = "Learn how Qibla Locator uses your location to calculate the direction to the Kaaba, which services receive technical information, and how your privacy is protected.";

useSeoMeta({
  title,
  description,
  robots: isIndexable ? "index,follow" : "noindex,follow",
  ogTitle: title,
  ogDescription: description,
  ogType: "article",
  ogUrl: canonicalUrl,
  twitterCard: "summary",
  twitterTitle: title,
  twitterDescription: description
});

useHead({
  htmlAttrs: { lang: "en" },
  link: [{ rel: "canonical", href: canonicalUrl }]
});
</script>

<template>
  <LegalDocumentShell
    title="Privacy Policy"
    eyebrow="TARRA SOFT / QIBLA LOCATOR / PRIVACY"
    description="Qibla Locator uses your location while the App is open to calculate the direction and distance to the Kaaba. The calculation happens on your device. We do not receive your location or collect personal data through the App."
    last-updated="December 27, 2026"
    last-updated-date="2026-12-27"
    app-name="Qibla Locator"
    application-id="com.tarra.qibla"
  >
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>Qibla Locator needs to know where you are to show you the way to the Kaaba. It uses your location for that and for nothing else. This Privacy Policy explains, in plain language, what information the App handles, where it goes, and which third parties are involved.</p>

    <section aria-labelledby="privacy-summary">
      <h2 id="privacy-summary">1. Summary at a Glance</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Question</th><th>Short answer</th></tr></thead>
          <tbody>
            <tr><td>Do we collect or store your personal data on our servers?</td><td><strong>No.</strong> We have no user accounts and no servers that receive your data.</td></tr>
            <tr><td>Does the App use your location?</td><td><strong>Yes, while it is open on your screen,</strong> to calculate the direction and distance to the Kaaba. The calculation happens on your device.</td></tr>
            <tr><td>Does your location leave your device?</td><td><strong>Yes, for the name of your city.</strong> Your device's geocoding service, usually Google's, receives your coordinates and returns the name. We don't receive them.</td></tr>
            <tr><td>Does the App use your location in the background?</td><td><strong>No.</strong></td></tr>
            <tr><td>Does the App keep a history of your locations?</td><td><strong>No.</strong> The position is kept in memory only and is gone when the App closes.</td></tr>
            <tr><td>Does the App contain ads, advertising IDs or analytics/tracking SDKs?</td><td><strong>No.</strong></td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="privacy-who">
      <h2 id="privacy-who">2. Who We Are</h2>
      <p>Qibla Locator is developed and published by <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia.</p>
      <p>We do not receive personal data through the App. If you email us, we receive what you include in your email (see Section 10).</p>
    </section>

    <section aria-labelledby="privacy-scope">
      <h2 id="privacy-scope">3. Scope</h2>
      <p>This Policy covers the Qibla Locator mobile application (the "<strong>App</strong>"). It does not cover third-party websites, apps or services that the App opens. Those are governed by their own privacy policies (see Section 5).</p>
    </section>

    <section aria-labelledby="privacy-information">
      <h2 id="privacy-information">4. Information the App Uses</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Information</th><th>What it is used for</th><th>Where it goes</th></tr></thead>
          <tbody>
            <tr><td><strong>Precise or approximate location</strong> (you choose which in Android's permission dialog)</td><td>Direction (bearing) and distance to the Kaaba</td><td>Calculated on your device. Your position itself is determined by Android and, on most devices, Google Play services.</td></tr>
            <tr><td><strong>The same coordinates</strong></td><td>The name of your city, province or country on the screen</td><td>Sent to your device's geocoding service (Section 5.1) when the App first finds you, again after you have moved about 1 km, again after a minute if it didn't answer, and when you tap the name or coordinates of your place.</td></tr>
            <tr><td><strong>Compass and motion sensors</strong></td><td>Which way your phone is pointing, and whether the compass can be trusted</td><td>Stays on your device.</td></tr>
            <tr><td><strong>Time of your device</strong></td><td>The clock, the greeting and the colours</td><td>Stays on your device.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does <strong>not</strong> save any of this. It has no settings, profile or history of its own.</p>
      <p>You can use the App with approximate location only. The direction is then a little less exact, which matters mainly when you are close to Makkah.</p>
    </section>

    <section aria-labelledby="privacy-third-parties">
      <h2 id="privacy-third-parties">5. Third Parties Involved</h2>
      <p>The App has no analytics, advertising or tracking SDKs. The features below involve a third party, which receives the technical information that any internet request includes (such as your IP address and device type) and handles it under its own privacy policy.</p>

      <h3>5.1 Location and geocoding services</h3>
      <p>Android provides the App with your position and turns coordinates into a place name. On most devices both are Google services. On devices without Google services, the manufacturer may use another provider. If you are offline, the App shows your coordinates instead of the name of the city.</p>

      <h3>5.2 Find Nearest Mosque</h3>
      <p>This button opens a Google Maps search for "mosque" in the Google Maps app or your browser. The App does not add your location to that search. Google Maps may use your location according to the permissions you gave <strong>it</strong>.</p>
      <p>If your device has neither, the App shows the Google Maps website in a page of its own. On that page, Google's website (and no other) can read your location, to show mosques near you. Google may also store cookies there.</p>

      <h3>5.3 Google Play</h3>
      <ul>
        <li>The App may ask Google Play to show its <strong>in-app review</strong> window. Your review and your Google account are handled by Google. We only see what Google shows publicly or to developers.</li>
        <li><strong>Dhikr Counter:</strong> the picture of prayer beads opens our Dhikr Counter app or, if you don't have it, its page on Google Play. To do this, the App asks Android whether that one app is installed. The answer stays on your device.</li>
        <li>Google may provide us with <strong>aggregated statistics</strong> through Google Play Console, such as install counts, and with crash reports from users who have enabled diagnostics sharing on their device.</li>
      </ul>
      <p>Google's privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></p>

      <h3>5.4 Donate</h3>
      <p>The gift button opens our page on <strong>SociaBuzz</strong> (<code>sociabuzz.com</code>) in your browser. What you enter there, including payment details, is collected and processed by SociaBuzz and its payment providers. They may show us the name, message and amount of your donation, as described on their page. Please read their privacy policy before donating.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Device Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why the App uses it</th></tr></thead>
          <tbody>
            <tr><td>Location (<code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>)</td><td>To calculate the direction and distance to the Kaaba. Android asks for your consent, and you can revoke it at any time in <em>Android Settings → Apps → Qibla Locator → Permissions</em>. Without it, the App cannot show the Qibla.</td></tr>
            <tr><td>Internet (<code>INTERNET</code>)</td><td>The Google Maps page described in Section 5.2.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does <strong>not</strong> request background location, or access to your contacts, camera, microphone, photos, call logs or SMS.</p>
    </section>

    <section aria-labelledby="privacy-retention">
      <h2 id="privacy-retention">7. Data Retention and Deletion</h2>
      <ul>
        <li><strong>Your location</strong> is kept only while the App is running, and we never have a copy of it.</li>
        <li><strong>Website data</strong> of the Google Maps page (Section 5.2) stays in the App's private storage. To delete it, uninstall the App or go to <em>Android Settings → Apps → Qibla Locator → Storage → Clear storage</em>.</li>
        <li><strong>Emails you send us</strong> are kept only as long as needed to answer you, and are then deleted unless the law requires us to keep them.</li>
        <li><strong>Data held by third parties</strong> (Google, SociaBuzz) is kept under their policies. You can manage your Google data at <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer">https://myaccount.google.com</a>.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">8. Your Rights</h2>
      <p>Depending on where you live, you may have rights over your personal data. These include access, correction, deletion, restricting or objecting to processing, data portability, and withdrawing consent. Such rights exist under Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022), the EU/UK GDPR, and US state laws such as the CCPA/CPRA.</p>
      <p>Because we do not receive or hold personal data through the App, there is normally nothing for us to access or delete. You can withdraw your consent to the use of your location at any time in Android Settings. For data held by Google or SociaBuzz, please contact them. For anything you have sent us by email, contact us (Section 10).</p>
      <p>We do <strong>not sell or share</strong> personal information, as those terms are defined under the CCPA/CPRA. You also have the right to lodge a complaint with your local data-protection authority.</p>
    </section>

    <section aria-labelledby="privacy-security">
      <h2 id="privacy-security">9. Security, Children and International Transfers</h2>
      <ul>
        <li><strong>Security:</strong> the App saves nothing about you, and the Google Maps page (Section 5.2) is loaded over an encrypted connection (https). No method of transmission is perfectly secure.</li>
        <li><strong>Children:</strong> the App is a general-audience worship tool, suitable for Muslims of all ages. We do not collect personal data from anyone, including children.</li>
        <li><strong>International transfers:</strong> we do not transfer your data, because we do not receive it. Third parties you interact with may process data in other countries under their own safeguards.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-changes-contact">
      <h2 id="privacy-changes-contact">10. Changes to This Policy and Contact</h2>
      <p>We may update this Policy when the App changes, and will change the "Last updated" date above. For material changes, we will also show a notice in the App or on its Google Play listing before they take effect.</p>
      <p>If you have any questions, requests or concerns about your privacy, please contact us:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></li>
        <li><strong>Post:</strong> TARRA Soft, Jl. Cakalang 253A, Malang, East Java, Indonesia</li>
      </ul>
    </section>

    <p class="legal-bismillah">JazakAllahu khayran for trusting Qibla Locator.</p>
  </LegalDocumentShell>
</template>
