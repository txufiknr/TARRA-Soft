<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = `${String(runtimeConfig.public.siteUrl).replace(/\/+$/, "")}/privacy/dhikr-counter`;
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Dhikr Counter Privacy Policy | TARRA Soft";
const description = "Learn what information Dhikr Counter handles, where it is stored, and which third parties are involved when you use optional online features.";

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
    eyebrow="TARRA SOFT / DHIKR COUNTER / PRIVACY"
    description="Dhikr Counter is made to help you remember Allah, not to collect information about you. This policy explains, in plain language, what information the App handles, where it is kept, and which third parties are involved when you use certain features."
    last-updated="December 3, 2026"
    last-updated-date="2026-12-03"
    app-name="Dhikr Counter"
    application-id="com.tarra.tasbih"
  >
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p><strong>Applies to:</strong> Dhikr Counter (<code>com.tarra.tasbih</code>) version 1.4.0 and later, including the optional <strong>Dhikr Counter Plus</strong> in-app purchase.</p>

    <section aria-labelledby="privacy-summary">
      <h2 id="privacy-summary">1. Summary at a Glance</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Question</th><th>Short answer</th></tr></thead>
          <tbody>
            <tr><td>Do we collect or store your personal data on our servers?</td><td><strong>No.</strong> We have no user accounts and no servers that receive your data.</td></tr>
            <tr><td>Where are your counts, dhikr lists, stats and reminders kept?</td><td><strong>Only on your device</strong>, in the App's private storage.</td></tr>
            <tr><td>Does the App contain ads, advertising IDs or analytics/tracking SDKs?</td><td><strong>No.</strong></td></tr>
            <tr><td>Who processes Dhikr Counter Plus payments?</td><td><strong>Google Play.</strong> We never see your card, bank or payment details.</td></tr>
            <tr><td>Is anything sent over the internet?</td><td>Only when you use an online feature: playing dhikr audio, opening the Give Sadaqah page, buying or restoring Plus, rating the App, or opening the Play Store.</td></tr>
            <tr><td>Can we read your backups?</td><td><strong>No.</strong> Backup files are created on your device and go only where you choose to send them.</td></tr>
            <tr><td>How do you delete everything?</td><td>Uninstall the App, or clear its storage in Android Settings.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="privacy-who">
      <h2 id="privacy-who">2. Who We Are</h2>
      <p>Dhikr Counter is developed and published by <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia.</p>
      <p>For the purposes of data-protection law, we would be the controller of any personal data we process. In practice, as explained below, we do not receive personal data through the App. If you email us, we receive what you include in your email (see Section 11).</p>
    </section>

    <section aria-labelledby="privacy-scope">
      <h2 id="privacy-scope">3. Scope</h2>
      <p>This Policy covers the Dhikr Counter mobile application, its Android home screen widgets and its notifications (together, the "<strong>App</strong>"). It does not cover third-party websites or services that the App links to or opens. Those are governed by their own privacy policies (see Section 5).</p>
    </section>

    <section aria-labelledby="privacy-device-data">
      <h2 id="privacy-device-data">4. Information Kept Only on Your Device</h2>
      <p>The App stores the following information <strong>locally</strong> in its private app storage on your device. It is never uploaded to us.</p>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Category</th><th>Examples</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td>Dhikr content</td><td>Built-in and custom dhikr titles, chant lines, targets, tags, pins, recently used dhikr</td><td>To show and count your dhikr</td></tr>
            <tr><td>Counting progress</td><td>Current count, round, custom target, last selected dhikr</td><td>To resume where you left off</td></tr>
            <tr><td>Worship statistics (Plus)</td><td>Daily totals, per-dhikr totals, streaks, daily target</td><td>To show your Statistics &amp; Streaks</td></tr>
            <tr><td>Reminders</td><td>Friday reminder setting; custom reminder titles, messages, times, days and linked dhikr</td><td>To schedule local notifications</td></tr>
            <tr><td>Preferences</td><td>Theme, Arabic font, text size, click sound, haptic pattern, sound/vibration toggles</td><td>To personalise the App</td></tr>
            <tr><td>Home screen widget state (Plus)</td><td>Displayed dhikr, count, round, recent widget tap totals</td><td>To keep widgets and the App in sync</td></tr>
            <tr><td>Plus status</td><td>Whether Plus is unlocked, which tier (product ID) was bought, when ownership was last checked, and whether a payment is pending</td><td>To unlock Plus features offline and avoid unnecessary checks with Google Play</td></tr>
          </tbody>
        </table>
      </div>
      <p>We do <strong>not</strong> store your name, email address, phone number, precise location, contacts, photos, payment details or purchase tokens.</p>
      <p>The App also reads some device settings <strong>on the device only</strong> to work correctly: your time zone (to ring reminders at the correct local time), notification permission status, ringer mode (so widget click sounds stay silent in Silent/Vibrate mode) and whether your device has a vibrator. These values are not stored for any other purpose and are not transmitted.</p>
    </section>

    <section aria-labelledby="privacy-third-parties">
      <h2 id="privacy-third-parties">5. Third Parties Involved When You Use Certain Features</h2>
      <p>The App has no analytics, advertising or tracking SDKs. Some features, however, necessarily involve a third party. When you use them, that third party receives the technical information any internet request includes (such as your IP address, device/browser type and the time of the request) and handles it under its own privacy policy.</p>

      <h3>5.1 Google Play (purchases, restore, reviews, store pages)</h3>
      <ul>
        <li><strong>Dhikr Counter Plus purchases and restores</strong> are processed entirely by <strong>Google Play Billing</strong>. Google handles your Google account, payment method, billing address, taxes and receipts. The App only receives confirmation of which Plus product your Google account owns and its purchase status. We do <strong>not</strong> receive your name, email or payment details, and the App does not store your purchase token.</li>
        <li><strong>When the App contacts Google Play:</strong>
          <ul>
            <li>opening the Plus page loads the local prices;</li>
            <li><strong>Restore Purchase</strong> checks your ownership;</li>
            <li>for users who have bought or started buying Plus, the App re-checks ownership in the background from time to time (at most about every 6 hours, or every 2 minutes while a payment is pending).</li>
          </ul>
        </li>
        <li>Free users who never open the Plus page do not trigger any of these checks.</li>
        <li><strong>Rate the App / In-app review</strong> uses Google Play's review flow. Your review and your Google account are handled by Google, and we only see what Google publicly shows to developers.</li>
        <li><strong>"More apps" and store links</strong> open the Google Play Store.</li>
        <li>Google may provide us with <strong>aggregated, non-identifying statistics</strong> through Google Play Console, such as install counts, ratings, and crash/ANR reports from users who have enabled diagnostics sharing on their device.</li>
      </ul>
      <p>Google's privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></p>

      <h3>5.2 Dhikr audio examples</h3>
      <p>When you play an audio example, the audio file is <strong>streamed</strong> from third-party Islamic audio hosts (currently <code>static.lifewithallah.com</code> and <code>server8.mp3quran.net</code>). These servers receive a standard request for the audio file. Audio is not played or downloaded unless you tap play.</p>

      <h3>5.3 Give Sadaqah</h3>
      <p>The <strong>Give Sadaqah</strong> page opens a charity website operated by our third-party charity partner (<code>dhikrcounter.charity.shokran.io</code>) inside an in-app browser (WebView).</p>
      <ul>
        <li>Any information you enter there, including payment details for a donation, is collected and processed by that partner and its payment providers, not by us.</li>
        <li>The page may use cookies or similar storage inside the App's WebView, as any website can.</li>
        <li>The link includes campaign tags that say where in the App you opened it (for example from Settings or from the Friday reminder). These tags do not identify you.</li>
        <li>Giving Sadaqah is completely separate from Dhikr Counter Plus. Please read the partner's own privacy policy before donating.</li>
      </ul>

      <h3>5.4 Sharing, backups and files</h3>
      <ul>
        <li><strong>Share App</strong> and <strong>Export Backup</strong> use Android's standard share sheet. Content goes only to the app or person <strong>you</strong> choose (for example a messaging app, Google Drive or email). Once shared, it is handled under that destination's privacy policy.</li>
        <li><strong>Import Backup</strong> uses Android's system file picker. The App reads only the single file you select, and only to restore it.</li>
        <li>Backup files contain your dhikr list, progress, statistics, reminders and portable preferences. They <strong>never</strong> contain your Plus purchase status. Please store them somewhere you trust.</li>
      </ul>

      <h3>5.5 Notifications</h3>
      <p>Reminders are <strong>local notifications</strong> scheduled on your device by Android. They are not push notifications sent from a server, and no notification content leaves your device.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Device Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why the App uses it</th></tr></thead>
          <tbody>
            <tr><td><code>INTERNET</code></td><td>Streaming audio examples, the Give Sadaqah page, Google Play purchases/restore, reviews and store links</td></tr>
            <tr><td><code>POST_NOTIFICATIONS</code></td><td>Showing Friday and custom dhikr reminders. Android asks for your consent, and you can revoke it anytime.</td></tr>
            <tr><td><code>RECEIVE_BOOT_COMPLETED</code></td><td>Re-creating your scheduled reminders after the device restarts</td></tr>
            <tr><td><code>VIBRATE</code></td><td>Haptic feedback while counting and on widgets</td></tr>
            <tr><td><code>WAKE_LOCK</code></td><td>Keeping the screen on while the auto-counter is running</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does <strong>not</strong> request access to your location, contacts, camera, microphone, photos, call logs or SMS.</p>
    </section>

    <section aria-labelledby="privacy-purchases">
      <h2 id="privacy-purchases">7. In-App Purchases (Dhikr Counter Plus)</h2>
      <ul>
        <li>Plus is an <strong>optional one-time purchase</strong> in three support tiers (Khair, Barakah, Ihsan). All tiers unlock the same features.</li>
        <li>Payment, tax collection, receipts and refunds are handled by Google Play under the <a href="https://play.google.com/about/play-terms/" target="_blank" rel="noopener noreferrer">Google Play Terms of Service</a>.</li>
        <li>Your Plus status is saved on your device so Plus works <strong>offline</strong>. It is linked to the Google account used for the purchase, and you can restore it on a new device with <strong>Restore Purchase</strong>.</li>
        <li>If a purchase is refunded or no longer owned, Plus features are locked again on that device, but <strong>none of your data is deleted</strong>.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-retention">
      <h2 id="privacy-retention">8. Data Retention and Deletion</h2>
      <p>Because your data lives only on your device, <strong>you are in full control of it</strong>:</p>
      <ul>
        <li><strong>Delete individual items</strong> (dhikr, reminders, statistics) inside the App.</li>
        <li><strong>Delete everything:</strong> uninstall the App, or go to <em>Android Settings → Apps → Dhikr Counter → Storage → Clear storage</em>. This removes all App data from the device, including any Give Sadaqah website data stored in the App's WebView.</li>
        <li><strong>Android device backups:</strong> if Android's own device backup is enabled on your phone, Android may back up App data to your Google account as part of your device backup, under Google's policies. You can manage this in Android Settings.</li>
        <li><strong>Backup files you exported</strong> remain wherever you saved or sent them until you delete them.</li>
        <li><strong>Purchase records</strong> are kept by Google Play under Google's policies. We cannot delete them, but you can manage your Google account at <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer">https://myaccount.google.com</a>.</li>
        <li><strong>Emails you send us</strong> are kept only as long as needed to answer you, and are then deleted unless the law requires us to keep them.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">9. Your Rights</h2>
      <p>Depending on where you live, you may have rights over your personal data. These include access, correction, deletion, restricting or objecting to processing, data portability, and withdrawing consent. Such rights exist under Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022), the EU/UK GDPR, and US state laws such as the CCPA/CPRA.</p>
      <p>Because we do not receive or hold personal data through the App, there is normally nothing for us to access or delete. You can exercise these rights directly:</p>
      <ul>
        <li><strong>On your device:</strong> view, export (Export Backup), edit or delete your data in the App, or clear its storage.</li>
        <li><strong>For purchase data:</strong> contact Google, which holds it.</li>
        <li><strong>For donation data:</strong> contact the Sadaqah partner, which holds it.</li>
        <li><strong>For anything you have sent us by email:</strong> contact us (Section 11).</li>
      </ul>
      <p>We do <strong>not sell or share</strong> personal information for advertising, as those terms are defined under the CCPA/CPRA. You also have the right to lodge a complaint with your local data-protection authority.</p>
    </section>

    <section aria-labelledby="privacy-security">
      <h2 id="privacy-security">10. Security, Children and International Transfers</h2>
      <ul>
        <li><strong>Security:</strong> App data is kept in Android's private app storage, which other apps cannot read. Backup imports are validated before anything is restored. No method of storage is perfectly secure, so please protect your device with a screen lock and keep exported backup files safe.</li>
        <li><strong>Children:</strong> the App is a general-audience worship tool, suitable for Muslims of all ages, and collects no personal data from anyone, including children. Purchases require a Google account and are subject to Google Play's parental controls and Family Link settings. Parents and guardians can contact us with any questions.</li>
        <li><strong>International transfers:</strong> we do not transfer your data, because we do not receive it. Third parties you interact with (Google, the audio hosts, the Sadaqah partner) may process data in other countries under their own safeguards.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-changes">
      <h2 id="privacy-changes">11. Changes to This Policy and Contact</h2>
      <p>We may update this Policy when the App changes, for example if a new feature uses a new third-party service. We will change the "Last updated" date above. For material changes, we will also show a notice in the App or on its Google Play listing before they take effect.</p>
      <p>If you have any questions, requests or concerns about your privacy, please contact us:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></li>
        <li><strong>Post:</strong> TARRA Soft, Jl. Cakalang 253A, Malang, East Java, Indonesia</li>
      </ul>
      <p>For the terms governing your use of the App, see the <NuxtLink to="/terms/dhikr-counter">Dhikr Counter Terms of Service</NuxtLink>.</p>
    </section>

    <p class="legal-bismillah">JazakAllahu khayran for trusting Dhikr Counter.</p>
  </LegalDocumentShell>
</template>
