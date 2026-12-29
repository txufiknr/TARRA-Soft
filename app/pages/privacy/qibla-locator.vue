<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = String(runtimeConfig.public.siteUrl).replace(/\/+$/, "") + "/privacy/qibla-locator";
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Qibla Locator Privacy Policy | TARRA Soft";
const description = "Learn how Qibla Locator handles location, compass sensors, optional Camera Mode and Qibla Locator Plus purchases, and which third parties receive information.";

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
    description="Qibla Locator calculates the direction and distance to the Kaaba on your device. This policy explains how location, sensors, optional Camera Mode and Google Play purchase checks are handled."
    last-updated="December 29, 2026"
    last-updated-date="2026-12-29"
    app-name="Qibla Locator"
    application-id="com.tarra.qibla"
  >
    <p><strong>Applies to:</strong> Qibla Locator (<code>com.tarra.qibla</code>) for Android, version 1.2.0 and later, including the optional <strong>Qibla Locator Plus</strong> upgrade and <strong>Camera Mode</strong>.</p>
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
            <tr><td>Does the App keep a history of your locations?</td><td><strong>No.</strong> Your GPS position is kept in memory only and is gone when the App closes. If you optionally choose a city or coordinates manually offline, only that single choice is saved on your device until you change it or switch back to GPS.</td></tr>
            <tr><td>Does the App record or upload camera images?</td><td><strong>No.</strong> Camera access is optional (only in Qibla Locator Plus <strong>Camera Mode</strong> after you tap <strong>Continue</strong>) and stays strictly as a live on-screen preview — nothing is ever recorded, stored or sent.</td></tr>
            <tr><td>Who processes Qibla Locator Plus payments?</td><td><strong>Google Play.</strong> We never see your card, bank or payment details.</td></tr>
            <tr><td>Is anything sent over the internet?</td><td>Only when you use an online feature: naming your city (geocoding), loading prices or checking/restoring Qibla Locator Plus with Google Play, the in-app review prompt, or opening the Google Maps, Play Store, Privacy Policy or Terms of Use pages.</td></tr>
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
            <tr><td><strong>The same coordinates</strong></td><td>The name of your city, province or country on the screen, plus your country code to pick km or miles automatically until you choose a unit in Settings</td><td>Sent to your device's geocoding service (Section 5.1) when the App first finds you, again after you have moved about 1 km, again after a minute if it didn't answer, and when you tap the name or coordinates of your place.</td></tr>
            <tr><td><strong>Compass and motion sensors</strong></td><td>Which way your phone is pointing, how it is tilted in Camera Mode, and whether the compass can be trusted</td><td>Stays on your device.</td></tr>
            <tr><td><strong>Camera preview (optional, Plus Camera Mode only)</strong></td><td>Displays a live camera view behind the Qibla direction line on screen</td><td>Stays on your device — <strong>never recorded, stored, analyzed or sent anywhere.</strong></td></tr>
            <tr><td><strong>Time of your device</strong></td><td>The clock, the greeting, the Day Phase colours, the daily sun check, the Live Sun &amp; Shadow Compass, and the magnetic model year</td><td>Stays on your device.</td></tr>
            <tr><td><strong>Review-prompt counter</strong> (number of distinct days you found the Qibla, the last day counted, and when a review was last requested)</td><td>So the App asks for a review only after you have used it on several days, and not repeatedly</td><td>Saved only in the App's private storage on your device (never sent anywhere).</td></tr>
            <tr><td><strong>Manually chosen city or coordinates (optional)</strong></td><td>So you can find the Qibla offline without GPS or location permission, and keep your choice across app launches</td><td>Saved only in the App's private storage on your device (never sent anywhere), and deleted when you switch back to GPS.</td></tr>
            <tr><td><strong>App preferences and Qibla Locator Plus state</strong> (chosen distance unit, alignment vibration and optional guided proximity pulse toggles, compass style, screen theme, Plus product ID, pending-purchase status, and last verification time/result)</td><td>So your preferences, appearance choices and Qibla Locator Plus unlock work immediately and 100% offline</td><td>Saved only in the App's private storage on your device (never sent to our servers). The App contacts Google Play only when you open the Plus page, tap <strong>Restore purchase</strong>, or periodically if you own Plus or have a pending payment.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does <strong>not</strong> save your GPS location, compass readings, profile or history. Only the small local preferences, review-prompt counter, optional manual city, and Plus unlock status listed above are stored on your device.</p>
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
        <li><strong>Qibla Locator Plus (optional one-time purchase in three equal-feature support tiers: Khair, Barakah, Ihsan):</strong> If you choose to upgrade to Qibla Locator Plus, payment processing, receipts, taxes, purchase restoration and refunds are handled entirely by <strong>Google Play Billing</strong> under Google's privacy policy. TARRA Soft never receives your payment card, bank or billing details. The App receives only confirmation of which Plus product your Google account owns and its purchase status; it does not store your purchase token, order ID, name or email.</li>
        <li><strong>When the App contacts Google Play:</strong> opening the Plus page loads prices and checks existing or pending purchases; <strong>Restore purchase</strong> checks ownership; and for users who own Plus or have a pending payment, the App re-checks ownership in the background from time to time (at most about every 6 hours, every 15 minutes after an offline or unanswered check, and every 2 minutes while a payment is pending). Free users who never open the Plus page and have not bought Plus do not initialize Google Play Billing in the background.</li>
        <li>The App may ask Google Play to show its <strong>in-app review</strong> window. Your review and your Google account are handled by Google. We only see what Google shows publicly or to developers.</li>
        <li><strong>Dhikr Counter:</strong> the picture of prayer beads opens our Dhikr Counter app or, if you don't have it, its page on Google Play. To do this, the App asks Android whether that one app is installed. The answer stays on your device.</li>
        <li>Google may provide us with <strong>aggregated statistics</strong> through Google Play Console, such as install counts, and with crash reports from users who have enabled diagnostics sharing on their device.</li>
      </ul>
      <p>Google's privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Device Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why the App uses it</th></tr></thead>
          <tbody>
            <tr><td>Location (<code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>)</td><td>To calculate the direction and distance to the Kaaba automatically. Android asks for your consent, and you can revoke it at any time in <em>Android Settings → Apps → Qibla Locator → Permissions</em>. Without it, you can still choose a city or enter coordinates manually offline.</td></tr>
            <tr><td>Camera (<code>CAMERA</code>, optional)</td><td>Only used in Qibla Locator Plus <strong>Camera Mode</strong> to show a live preview behind the Qibla direction line. Requested only after you tap <strong>Continue</strong> on the in-app explanation; you can also choose <strong>Without camera</strong> or revoke it anytime in Android Settings. Nothing is recorded, stored or sent.</td></tr>
            <tr><td>Internet (<code>INTERNET</code>)</td><td>Loading prices, purchases and ownership checks through Google Play, the in-app review prompt, the geocoding service that names your city (Section 4), and the Google Maps page described in Section 5.2.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does <strong>not</strong> request background location, or access to your contacts, microphone, photos, call logs or SMS.</p>
    </section>

    <section aria-labelledby="privacy-retention">
      <h2 id="privacy-retention">7. Data Retention and Deletion</h2>
      <ul>
        <li><strong>Your GPS location</strong> is kept only while the App is running, and we never have a copy of it.</li>
        <li><strong>Your camera preview (if used in Camera Mode)</strong> is shown live on screen only and is never recorded, saved to device storage or sent anywhere.</li>
        <li><strong>Your manually chosen city or coordinates (if used)</strong> stay only in the App's private storage on your device. To delete them, tap the city name and choose <strong>Use automatic GPS</strong>, uninstall the App, or go to <em>Android Settings → Apps → Qibla Locator → Storage → Clear storage</em>.</li>
        <li><strong>The review-prompt counter, local preferences and Plus status cache</strong> stay in the App's private storage on your device. To delete them, uninstall the App or go to <em>Android Settings → Apps → Qibla Locator → Storage → Clear storage</em>. If you bought Qibla Locator Plus, you can restore it anytime on the same Google account via <strong>Restore purchase</strong>. If a purchase is refunded or no longer owned, Plus features are locked again on that device, but your styles, themes and settings are kept.</li>
        <li><strong>Purchase records</strong> (receipts, payment method and order history) are kept by Google Play under Google's policies. We cannot delete them, but you can manage your Google account at <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer">https://myaccount.google.com</a>.</li>
        <li><strong>Website data</strong> of the Google Maps page (Section 5.2) stays in the App's private storage. To delete it, uninstall the App or go to <em>Android Settings → Apps → Qibla Locator → Storage → Clear storage</em>.</li>
        <li><strong>Emails you send us</strong> are kept only as long as needed to answer you, and are then deleted unless the law requires us to keep them.</li>
        <li><strong>Data held by third parties</strong> (Google) is kept under their policies. You can manage your Google data at <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer">https://myaccount.google.com</a>.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">8. Your Rights</h2>
      <p>Depending on where you live, you may have rights over your personal data. These include access, correction, deletion, restricting or objecting to processing, data portability, and withdrawing consent. Such rights exist under Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022), the EU/UK GDPR, and US state laws such as the CCPA/CPRA.</p>
      <p>Because we do not receive or hold personal data through the App, there is normally nothing for us to access or delete. You can withdraw your consent to the use of your location or camera at any time in Android Settings. For data held by Google, please contact them. For anything you have sent us by email, contact us (Section 10).</p>
      <p>We do <strong>not sell or share</strong> personal information, as those terms are defined under the CCPA/CPRA. You also have the right to lodge a complaint with your local data-protection authority.</p>
    </section>

    <section aria-labelledby="privacy-security">
      <h2 id="privacy-security">9. Security, Children and International Transfers</h2>
      <ul>
        <li><strong>Security:</strong> the App saves no GPS location history or personal profile on your device (only the small local preferences, review-prompt counter, optional manually chosen city and Plus status cache in Section 4), and the Google Maps page (Section 5.2) is loaded over an encrypted connection (https). No method of transmission is perfectly secure.</li>
        <li><strong>Children:</strong> the App is a general-audience worship tool, suitable for Muslims of all ages. We do not collect personal data from anyone, including children. Purchases require a Google account and are subject to Google Play's parental controls and Family Link settings.</li>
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
