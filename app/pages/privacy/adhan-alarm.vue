<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = String(runtimeConfig.public.siteUrl).replace(/\/+$/, "") + "/privacy/adhan-alarm";
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Adhan Alarm Privacy Policy | TARRA Soft";
const description = "Learn what Adhan Alarm calculates locally, how location and optional map features work, and which third-party services receive information.";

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
    eyebrow="TARRA SOFT / ADHAN ALARM / PRIVACY"
    description="Adhan Alarm calculates prayer times and schedules Adhan alerts on your device. Your prayer tracker, preferences and locally calculated schedules stay on your phone; optional map and place-name features may connect to third-party services."
    last-updated="December 29, 2026"
    last-updated-date="2026-12-29"
    app-name="Adhan Alarm"
    application-id="com.tarra.adhan"
  >
    <p><strong>Applies to:</strong> Adhan Alarm (formerly Adhan Notifier, <code>com.tarra.adhan</code>) for Android.</p>
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>Adhan Alarm needs to know your location to calculate accurate prayer times and schedule Adhan alerts for where you are. This Privacy Policy explains, in plain language, what information the App handles, where it goes, what stays on your device, and which third parties are involved.</p>

    <section aria-labelledby="privacy-summary">
      <h2 id="privacy-summary">1. Summary at a Glance</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Question</th><th>Short answer</th></tr></thead>
          <tbody>
            <tr><td>Do we collect or store your personal data on our servers?</td><td><strong>No.</strong> We have no user accounts and no servers that receive your data.</td></tr>
            <tr><td>Does the App use your location?</td><td><strong>Yes.</strong> It uses your location to calculate daily and monthly prayer times and show your city name. You can allow automatic GPS location or pick a location manually on the map.</td></tr>
            <tr><td>Does your location leave your device?</td><td><strong>Only to name your city, or when you use the map.</strong> Prayer times are calculated on your phone. Your coordinates are sent to your device's geocoding service (usually Google) to display your city or address. We do not receive them.</td></tr>
            <tr><td>Does the App store your prayer tracker history?</td><td><strong>Only on your device.</strong> Completed prayer checks, excused/Haid pause records, notification preferences, cached prayer times and your chosen location stay in the App's private storage on your phone.</td></tr>
            <tr><td>Does the App require an account, subscription or cloud sync?</td><td><strong>No.</strong> The App has no accounts, no subscription or Play Billing, and no cloud sync.</td></tr>
            <tr><td>Does the App contain ads, advertising IDs or analytics/tracking SDKs?</td><td><strong>No.</strong></td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="privacy-who">
      <h2 id="privacy-who">2. Who We Are</h2>
      <p>Adhan Alarm is developed and published by <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia.</p>
      <p>We do not receive personal data through the App. If you email us, we receive what you include in your email (see Section 10).</p>
    </section>

    <section aria-labelledby="privacy-scope">
      <h2 id="privacy-scope">3. Scope</h2>
      <p>This Policy covers the Adhan Alarm mobile application (the "<strong>App</strong>"). It does not cover third-party websites, APIs, apps or services that the App connects to or opens. Those are governed by their own privacy policies (see Section 5).</p>
    </section>

    <section aria-labelledby="privacy-information">
      <h2 id="privacy-information">4. Information the App Uses</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Information</th><th>What it is used for</th><th>Where it goes</th></tr></thead>
          <tbody>
            <tr><td><strong>Precise or approximate location</strong> (GPS, or a pin you pick manually on the map)</td><td>Calculating daily and monthly Islamic prayer times and detecting when you move to a new city so alarms can be rescheduled</td><td>Sent to your device's geocoding service for a readable city/address name. Your last coordinates and optional manual location are also saved in the App's private storage on your device, so prayer times and alarms work offline and after a restart.</td></tr>
            <tr><td><strong>Address search queries</strong> (only when you type in <em>Locate on map</em>)</td><td>Finding places on the map picker</td><td>Sent to OpenStreetMap / Nominatim geocoding services (Section 5.3).</td></tr>
            <tr><td><strong>Prayer completion history and excused pause days</strong></td><td>Tracking which of the five obligatory prayers you have marked as done each day, and optionally recording excused/Haid pause days (including active pause start date, backfilled pause dates, and whether alerts are muted, silent visual-only or kept normal during a pause) to protect streaks and adjust Adhan alarms locally</td><td>Saved only in the App's private storage on your device. It is never sent anywhere; this is not medical tracking and there is no cloud sync.</td></tr>
            <tr><td><strong>App preferences and appearance</strong></td><td>Remembering onboarding completion, theme mode (Deep Sanctuary, Daylight Linen, Parchment Sepia, Follow System or Auto by Prayer), Arabic prayer-name subtitles, calculation method, Asr juristic school, Hijri offset, manual minute offsets, Pre-Adhan lead time, foreground 10-second countdown cue sound/vibration choices, ongoing next-prayer pin toggle, special-prayer reminder toggle (Eid and local eclipses), and calm review-prompt cooldown timestamps</td><td>Saved only in the App's private storage on your device. It is never sent anywhere.</td></tr>
            <tr><td><strong>Prayer visibility and notification preferences</strong></td><td>Remembering which voluntary times are shown, which alerts are active, your chosen sound/alarm/vibration/silent mode per prayer, and whether you finished the notification setup wizard</td><td>Saved only in the App's private storage on your device. It is never sent anywhere.</td></tr>
            <tr><td><strong>Cached prayer times, scheduled alarms and home-screen widget snapshot</strong></td><td>Showing prayer times when offline, displaying the next prayer and countdown on the Android home-screen widget, and triggering Adhan/reminder notifications on time</td><td>Saved only in the App's private storage and Android's local AlarmManager / AppWidget. The list of coming alarms includes your coordinates and place name. It is kept in storage that Android can open before you first unlock the phone after a restart, so that alarms still ring, and it is left out of Android's backups.</td></tr>
            <tr><td><strong>Duha, Qiyam/night thirds, forbidden/Makruh windows, Eid windows and local eclipse visibility</strong></td><td>Offline prayer-time calculations and occasional-prayer guides/reminders, including the solar eye-safety warning</td><td>Calculated locally on your device from your location, date and the bundled astronomical catalog; never sent anywhere.</td></tr>
            <tr><td><strong>Device time and time zone</strong></td><td>Clock display, greeting, countdowns, Hijri date and local notification schedules</td><td>Stays on your device.</td></tr>
            <tr><td><strong>Generated schedule image</strong> (only when you tap <strong>Share</strong> on Monthly Schedules)</td><td>Creating a PNG image of the Hijri-month timetable so you can share it</td><td>Written to the App's private documents folder and handed to the app you choose in Android's system share sheet.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="privacy-third-parties">
      <h2 id="privacy-third-parties">5. Third Parties Involved</h2>
      <p>The App has no analytics, advertising or tracking SDKs. The optional features below connect to third-party services, which receive the technical information included in any internet request (such as your IP address and device/user-agent details) and process it under their own privacy policies.</p>

      <h3>5.1 Prayer times: no third party</h3>
      <p>The App calculates prayer times, Eid windows and local solar/lunar eclipse visibility <strong>on your device</strong>, using standard astronomical formulas and a bundled offline catalog. This does not send your location anywhere. Alarms are renewed in the background from your saved location, without internet and without asking for your position again.</p>
      <p>Earlier versions before 1.2.1 sent your coordinates and the date to the Aladhan prayer-times service. The App no longer contacts that service.</p>

      <h3>5.2 Device location and geocoding services</h3>
      <p>Android determines your GPS position and converts coordinates into a district, city or street address. On most devices both are provided by Google Play services; on devices without Google services, the manufacturer may use another provider.</p>

      <h3>5.3 OpenStreetMap and Nominatim (Manual Map Picker)</h3>
      <p>When you choose <strong>Locate on map</strong>, the map loads tiles and address autocomplete suggestions from OpenStreetMap / Nominatim services. If you never open the map picker, no requests are sent to OpenStreetMap.</p>
      <p><a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">OpenStreetMap privacy policy</a></p>

      <h3>5.4 Find Nearest Mosque</h3>
      <p>Tapping <strong>Find Nearest Mosque</strong> opens a Google Maps search for "mosque" in the Google Maps app or your browser. The App does not append your coordinates to that link; Google Maps uses your location only according to the permissions you granted <strong>it</strong>.</p>
      <p>If your device has neither the Maps app nor a browser, the App opens the Google Maps website inside an in-app page. On that page, only Google's website (over HTTPS) can read your location to show mosques near you. Google may also store cookies there.</p>

      <h3>5.5 Google Play</h3>
      <ul>
        <li><strong>In-app reviews:</strong> the App may ask Google Play (via Play Core) to display its in-app review card. Your review and Google account are handled by Google.</li>
        <li><strong>In-app updates and version checks:</strong> the App checks Google Play for newer versions so you can update easily.</li>
        <li><strong>Companion apps:</strong> tapping the Qibla Locator, Dhikr Counter or Qur'an Recite shortcuts checks Android package visibility for those TARRA Soft apps (<code>com.tarra.qibla</code>, <code>com.tarra.tasbih</code>, <code>com.tarra.alquran</code>) to open them or their Play Store pages. That check stays on your device.</li>
        <li><strong>Aggregated diagnostics:</strong> Google may provide us with aggregated Play Console statistics (such as install counts) and crash reports from users who enabled diagnostics sharing on their device.</li>
      </ul>
      <p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's privacy policy</a></p>

      <h3>5.6 Donate</h3>
      <p>The gift button opens our page on <strong>SociaBuzz</strong> (<code>sociabuzz.com</code>) in your browser. Any information or payment details you enter there are handled by SociaBuzz and its payment providers under their own policies. They may show us the name, message and amount of your donation.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Device Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why the App uses it</th></tr></thead>
          <tbody>
            <tr><td>Location (<code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>)</td><td>To detect your location for accurate prayer times. Android asks for your consent, and you can revoke it at any time in <em>Android Settings → Apps → Adhan Alarm → Permissions</em> or switch to a manually picked map location.</td></tr>
            <tr><td>Internet and network state (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>)</td><td>To look up place names, load map tiles when you open the map picker, and check for app updates.</td></tr>
            <tr><td>Notifications (<code>POST_NOTIFICATIONS</code>)</td><td>To display Adhan and prayer reminder notifications (Android 13+).</td></tr>
            <tr><td>Exact alarms (<code>SCHEDULE_EXACT_ALARM</code>)</td><td>To deliver prayer-time alarms at the exact minute each prayer begins. Android then shows the next prayer as your next alarm.</td></tr>
            <tr><td>Run at startup (<code>RECEIVE_BOOT_COMPLETED</code>)</td><td>To restore prayer alarms after your phone restarts, even before you unlock it.</td></tr>
            <tr><td>Prevent phone from sleeping and vibrate (<code>WAKE_LOCK</code>, <code>VIBRATE</code>)</td><td>To wake the screen and vibrate when a scheduled prayer alarm fires, and for optional foreground 10-second countdown vibration cues.</td></tr>
            <tr><td>Foreground service (<code>FOREGROUND_SERVICE</code>)</td><td>Declared by software libraries the App includes. The App itself runs no foreground service.</td></tr>
          </tbody>
        </table>
      </div>
      <p>In addition, the optional notification reliability wizard can open your device's <strong>Battery optimization</strong> and OEM Auto-Start settings so you can exempt the App if your manufacturer suppresses background alarms.</p>
      <p>Legacy Android storage declarations (<code>READ_EXTERNAL_STORAGE</code>, <code>WRITE_EXTERNAL_STORAGE</code>) are merged by notification/background libraries for compatibility with older Android versions; the App does not browse or read your gallery or personal files and only writes its own generated schedule PNG to its app-private documents folder.</p>
      <p>The App does <strong>not</strong> ask for runtime access to background location (<code>ACCESS_BACKGROUND_LOCATION</code>), contacts, camera, microphone, photos/media library, call logs or SMS.</p>
    </section>

    <section aria-labelledby="privacy-retention">
      <h2 id="privacy-retention">7. Data Retention and Deletion</h2>
      <ul>
        <li><strong>Locally saved preferences, location cache, prayer tracker history, excused/Haid pause records and home-screen widget snapshot</strong> remain on your device until you change or delete them. To remove all local data, uninstall the App or go to <em>Android Settings → Apps → Adhan Alarm → Storage → Clear storage</em>.</li>
        <li><strong>Shared schedule PNG images</strong> written to the App's private documents folder are also removed when you clear storage or uninstall the App.</li>
        <li><strong>Emails you send us</strong> are kept only as long as needed to reply and are then deleted unless required by law.</li>
        <li><strong>Data processed by third parties</strong> (Google, OpenStreetMap and SociaBuzz) is retained under their respective privacy policies.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">8. Your Rights</h2>
      <p>Depending on where you live, you may have rights over your personal data—including access, correction, deletion, restriction or objection to processing, data portability and withdrawing consent—under Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022), the EU/UK GDPR, and US state laws such as the CCPA/CPRA.</p>
      <p>Because we do not collect or store your personal data on our servers, you are in direct control of all locally stored App data and permissions in Android Settings. For data handled by third parties (Google, OpenStreetMap and SociaBuzz), please contact them directly. For any email correspondence you sent us, contact us (Section 10).</p>
      <p>We do <strong>not sell or share</strong> personal information as those terms are defined under the CCPA/CPRA. You also have the right to lodge a complaint with your local data-protection authority.</p>
    </section>

    <section aria-labelledby="privacy-security">
      <h2 id="privacy-security">9. Security, Children and International Transfers</h2>
      <ul>
        <li><strong>Security:</strong> Requests to Google Play use encrypted HTTPS connections, and local data is stored in Android's sandboxed App storage. No method of internet transmission or electronic storage is 100% secure.</li>
        <li><strong>Children:</strong> the App is a general-audience Islamic worship utility suitable for Muslims of all ages. We do not knowingly collect personal data from anyone, including children.</li>
        <li><strong>International transfers:</strong> we do not transfer your data because we do not collect it on our servers. Third-party services you interact with (such as Google, OpenStreetMap and SociaBuzz) may process requests in other countries under their own safeguards.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-changes-contact">
      <h2 id="privacy-changes-contact">10. Changes to This Policy and Contact</h2>
      <p>We may update this Policy when the App changes, and will update the "Last updated" date above. For material changes, we will also provide notice in the App or on its Google Play listing before they take effect.</p>
      <p>If you have any questions, requests or concerns about your privacy, please contact us:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></li>
        <li><strong>Post:</strong> TARRA Soft, Jl. Cakalang 253A, Malang, East Java, Indonesia</li>
      </ul>
    </section>

    <p class="legal-bismillah">JazakAllahu khayran for trusting Adhan Alarm.</p>
  </LegalDocumentShell>
</template>
