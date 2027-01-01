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
    description="Adhan Alarm calculates prayer times and schedules Adhan alerts on your device. Your prayer tracker, preferences and locally calculated schedules stay on your phone, and in your own Android backup if it is on; optional map and place-name features may connect to third-party services."
    last-updated="January 1, 2027"
    last-updated-date="2027-01-01"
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
            <tr><td>Does the App use your location?</td><td><strong>Yes</strong>, to calculate daily and monthly prayer times and show your city name. You can either allow automatic GPS location, choose a city, or pick a point on the map.</td></tr>
            <tr><td>Does your location leave your device?</td><td><strong>Only to name your city, or when you use the map.</strong> Prayer times are calculated on your phone. Your coordinates are sent to your device's geocoding service (usually Google) to display your city or address. We do not receive them.</td></tr>
            <tr><td>Does the App store your prayer tracker history?</td><td><strong>On your device, and in your own Android backup if it is on.</strong> Your completed prayer checks, fasting log, excused/Haid pause records, notification preferences, cached prayer times, and chosen location stay in the App's private storage on your phone. If Android's backup is turned on, Google keeps a copy of them for you (Section 5.7). We never receive any of it.</td></tr>
            <tr><td>Does the App require an account, subscription, or cloud sync?</td><td><strong>No.</strong> The App has no accounts, no subscription or Play Billing, and no cloud sync of its own.</td></tr>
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
            <tr><td><strong>Precise or approximate location</strong> (GPS, a city you choose, or a pin you pick manually on the map)</td><td>Calculating daily and monthly Islamic prayer times and detecting when you move to a new city so alarms can be rescheduled</td><td>Sent to your device's geocoding service for a readable city/address name. Your last coordinates and optional manual location are also saved in the App's private storage on your device, so prayer times and alarms work offline and after a restart.</td></tr>
            <tr><td><strong>Address search queries</strong> (only when you type in <em>Locate on map</em>)</td><td>Finding places on the map picker</td><td>Sent to Photon, a search service by komoot, with a language for the results (Section 5.3)</td></tr>
            <tr><td><strong>Prayer completion history &amp; excused pause days</strong></td><td>Tracking which of the five obligatory prayers you have marked as done each day, remembering which past-prayer check-in prompts you dismissed, and optionally recording excused/Haid pause days (including active pause start date, backfilled pause dates, and whether alerts are muted, silent visual-only, or kept normal during a pause) to protect streaks and adjust Adhan alarms locally</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7). We never receive it, and there is no medical tracking</td></tr>
            <tr><td><strong>Fasting log</strong> (only if you use it)</td><td>Showing which days of Ramadan you marked as fasted or not fasted, and counting the fasts you want to make up, including a number you enter for earlier years. The App never asks for a reason. It only suggests the days of an excused/Haid pause as not fasted, and you decide</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7). We never receive it</td></tr>
            <tr><td><strong>Your mosque's timetable</strong> (only if you use <em>Match My Masjid</em>)</td><td>Finding the calculation method whose times come closest to the Adhan times you enter</td><td>Compared on your device and not saved. Only the method and the minute corrections you accept are kept, as preferences</td></tr>
            <tr><td><strong>App preferences &amp; appearance</strong></td><td>Remembering onboarding completion, chosen display language (or <em>Follow Device</em>, plus a device-local Android 13+ language sync marker in <code>noBackupFilesDir/app_locale</code>), theme mode (<code>Deep Sanctuary</code>, <code>Daylight Linen</code>, <code>Parchment Sepia</code>, <code>Follow System</code>, or <code>Auto by Prayer</code>), Arabic prayer-name subtitles, calculation method, Asr juristic school, high-latitude Fajr and Isha rule, Hijri offset, the Ramadan and Eid dates you choose, which Ramadan cards you closed, manual minute offsets, Pre-Adhan lead time, Still Time reminder, Suhoor alarm time, foreground 10-second countdown cue sound/vibration choices, ongoing next-prayer pin toggle, special-prayer reminder toggle (Eid &amp; local eclipses), and calm review-prompt cooldown timestamps</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7)</td></tr>
            <tr><td><strong>Prayer visibility &amp; notification preferences</strong></td><td>Remembering which voluntary times are shown, which alerts are active, your chosen sound/alarm/vibration/silent mode per prayer, which prayers may ring although the phone is on silent, whether you finished the notification setup wizard, and whether you told the App that your phone's own auto-start setting is on</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7)</td></tr>
            <tr><td><strong>Cached prayer times, scheduled alarms &amp; home screen widget snapshot</strong></td><td>Showing prayer times when offline, displaying the next prayer and countdown on the Android home screen widget, and triggering Adhan/reminder notifications on time</td><td>Saved only in the App's private storage and Android's local AlarmManager / AppWidget. The list of coming alarms includes your coordinates and place name, the settings your alerts depend on (such as the calculation method, the Suhoor alarm, and the first and last days of Ramadan), whether and how alerts are paused, what became of the alerts of the past 7 days, prayers you marked as done in the past seven days, so that you are not reminded of them, and those marked in a notification until the App has added them to your history. It is kept in storage that Android can open before you first unlock the phone after a restart, so that alarms still ring, and it is left out of Android's backups.</td></tr>
            <tr><td><strong>Duha, Qiyam/night thirds, forbidden/Makruh windows, Eid windows &amp; local eclipse visibility</strong></td><td>Offline prayer-time calculations and occasional-prayer guides/reminders (including solar eye-safety warning) using the bundled astronomical catalog</td><td>Calculated locally on your device from your location/date and the bundled catalog; never sent anywhere</td></tr>
            <tr><td><strong>Device time and time zone</strong></td><td>Clock display, greeting, countdowns, Hijri date and local notification schedules</td><td>Stays on your device.</td></tr>
            <tr><td><strong>Generated schedule image</strong> (only when you tap <strong>Share</strong> on the Schedule page)</td><td>Creating a PNG image of the timetable of the month or of Ramadan so you can share it</td><td>Written to the App's own temporary folder and handed to the app you choose in Android's system share sheet</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="privacy-third-parties">
      <h2 id="privacy-third-parties">5. Third Parties Involved</h2>
      <p>The App has no analytics, advertising, or tracking SDKs. The features below connect to third-party services, which receive the technical information included in any internet request (such as your IP address and device/user-agent details) and process it under their own privacy policies.</p>

      <h3>5.1 Prayer times: no third party</h3>
      <p>The App calculates prayer times, Eid windows, and local Solar/Lunar eclipse visibility <strong>on your device</strong>, using standard astronomical formulas and a bundled offline catalog. This does not send your location anywhere. Alarms are renewed in the background the same way: from your saved location, without internet and without asking for your position again.</p>
      <p>Versions before 1.2.1 sent your coordinates and the date to the Aladhan prayer-times service (<code>api.aladhan.com</code>). The App no longer contacts it.</p>

      <h3>5.2 Device location and geocoding services</h3>
      <p>Android determines your GPS position and converts coordinates into a district, city or street address. On most devices both are provided by Google Play services; on devices without Google services, the manufacturer may use another provider.</p>

      <h3>5.3 OpenStreetMap &amp; Photon by komoot (Manual Map Picker)</h3>
      <p>When you choose <strong>Locate on map</strong>, the map loads its tiles from OpenStreetMap. While you type in its search field, the text is sent to <strong>Photon</strong> (<code>photon.komoot.io</code>), a search service for OpenStreetMap places run by komoot GmbH in Germany, together with the language for the results (English, German or French). As with any internet request, both also receive your IP address. If you never open the map picker, nothing is sent to either of them.</p>
      <p>OpenStreetMap privacy policy: <a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">https://osmfoundation.org/wiki/Privacy_Policy</a></p>
      <p>komoot privacy policy: <a href="https://www.komoot.com/privacy" target="_blank" rel="noopener noreferrer">https://www.komoot.com/privacy</a></p>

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
      <p>Google's privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></p>

      <h3>5.6 Donate</h3>
      <p>The gift button opens our page on <strong>SociaBuzz</strong> (<code>sociabuzz.com</code>) in your browser. Any information or payment details you enter there are handled by SociaBuzz and its payment providers under their own policies. They may show us the name, message and amount of your donation.</p>

      <h3>5.7 Android's backup</h3>
      <p>Android can back up the data of your apps, so that a new phone gets it back. If you have turned this on, your settings, chosen or last location, prayer history, fasting log, and excused/Haid pause records are part of the backup, which <strong>Google</strong> keeps in your Google account under its own privacy policy. They can also move directly from your old phone to a new one while you set it up. The list of coming alarms and the widget's snapshot are left out.</p>
      <p>We have no access to any backup. To keep the App's data out of it, turn off the backup in Android's settings, usually under <em>Settings → Google → Backup</em>. This applies to all apps, and you can delete an existing backup there or in Google Drive.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Device Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why the App uses it</th></tr></thead>
          <tbody>
            <tr><td>Location (<code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>)</td><td>To detect your location for accurate prayer times. Android asks for your consent, and you can revoke it at any time in <em>Android Settings → Apps → Adhan Alarm → Permissions</em> or switch to a manually picked map location.</td></tr>
            <tr><td>Internet &amp; network state (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>)</td><td>To look up place names, load map tiles and search for addresses when you open the map picker, show Google Maps inside the App if your device has neither the Maps app nor a browser, and check for app updates.</td></tr>
            <tr><td>Notifications (<code>POST_NOTIFICATIONS</code>)</td><td>To display Adhan and prayer reminder notifications (Android 13+).</td></tr>
            <tr><td>Exact alarms (<code>SCHEDULE_EXACT_ALARM</code>)</td><td>To deliver prayer time alarms at the exact minute each prayer begins, and the optional reminders and the Suhoor alarm at the time you chose. Android then shows the next prayer or the Suhoor alarm as your next alarm.</td></tr>
            <tr><td>Run at startup (<code>RECEIVE_BOOT_COMPLETED</code>)</td><td>To restore prayer alarms after your phone restarts, even before you unlock it.</td></tr>
            <tr><td>Prevent phone from sleeping &amp; vibrate (<code>WAKE_LOCK</code>, <code>VIBRATE</code>)</td><td>To wake the screen and vibrate when a scheduled prayer or Suhoor alarm fires, and for optional foreground 10-second countdown vibration cues.</td></tr>
            <tr><td>Foreground service (<code>FOREGROUND_SERVICE</code>)</td><td>Declared by software libraries the App includes. The App itself runs no foreground service.</td></tr>
          </tbody>
        </table>
      </div>
      <p>In addition, the optional notification reliability wizard can open your device's <strong>Battery optimization</strong> and OEM Auto-Start settings so you can exempt the App if your manufacturer suppresses background alarms.</p>
      <p>Legacy Android storage declarations (<code>READ_EXTERNAL_STORAGE</code>, <code>WRITE_EXTERNAL_STORAGE</code>) are merged by notification/background libraries for compatibility with older Android versions; the App does not browse or read your gallery or personal files and only writes its own generated schedule PNG to its app-private temporary folder.</p>
      <p>The notification library that the App keeps for one more version, to clear the alarms of older versions, also declares permissions for number badges and shortcuts of various home screens (such as <code>READ_APP_BADGE</code> and those of Samsung, Huawei, Oppo, Sony, and HTC launchers). The App uses none of them, and they give no access to personal data.</p>
      <p>The App does <strong>not</strong> ask for runtime access to background location (<code>ACCESS_BACKGROUND_LOCATION</code>), contacts, camera, microphone, photos/media library, call logs or SMS.</p>
    </section>

    <section aria-labelledby="privacy-retention">
      <h2 id="privacy-retention">7. Data Retention and Deletion</h2>
      <ul>
        <li><strong>Locally saved preferences, location cache, prayer tracker history, fasting log, excused/Haid pause records, and home screen widget snapshot</strong> remain on your device until you change or delete them. To remove all local data, uninstall the App or go to <em>Android Settings → Apps → Adhan Alarm → Storage → Clear storage</em>. A copy in Android's backup stays until it is deleted there (Section 5.7).</li>
        <li><strong>Shared schedule PNG images</strong> written to the App's temporary folder are removed when Android needs the space, when you clear the App's cache or storage, or when you uninstall it.</li>
        <li><strong>Emails you send us</strong> are kept only as long as needed to reply and are then deleted unless required by law.</li>
        <li><strong>Data processed by third parties</strong> (Google, OpenStreetMap, komoot, SociaBuzz) is retained under their respective privacy policies.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">8. Your Rights</h2>
      <p>Depending on where you live, you may have rights over your personal data—including access, correction, deletion, restriction or objection to processing, data portability and withdrawing consent—under Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022), the EU/UK GDPR, and US state laws such as the CCPA/CPRA.</p>
      <p>Because we do not collect or store your personal data on our servers, you are in direct control of all locally stored app data and permissions in Android Settings. For data handled by third parties (Google, OpenStreetMap, komoot, SociaBuzz), please contact them directly. For any email correspondence you sent us, contact us (Section 10).</p>
      <p>We do <strong>not sell or share</strong> personal information as those terms are defined under the CCPA/CPRA. You also have the right to lodge a complaint with your local data-protection authority.</p>
    </section>

    <section aria-labelledby="privacy-security">
      <h2 id="privacy-security">9. Security, Children and International Transfers</h2>
      <ul>
        <li><strong>Security:</strong> Requests to Google Play use encrypted HTTPS connections, and local data is stored in Android's sandboxed App storage. No method of internet transmission or electronic storage is 100% secure.</li>
        <li><strong>Children:</strong> the App is a general-audience Islamic worship utility suitable for Muslims of all ages. We do not knowingly collect personal data from anyone, including children.</li>
        <li><strong>International transfers:</strong> we do not transfer your data because we do not collect it on our servers. Third-party services you interact with (such as Google, OpenStreetMap, komoot, and SociaBuzz) may process requests in other countries under their own safeguards.</li>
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
