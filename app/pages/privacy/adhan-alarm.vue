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
    last-updated="January 2, 2027"
    last-updated-date="2027-01-02"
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
            <tr><td>Does the App store your prayer tracker history?</td><td><strong>On your device, and in your own Android backup if it is on.</strong> Your completed prayer checks, fasting log, excused/Haid pause records, the number of prayers to make up, notification preferences, cached prayer times, and chosen location stay in the App's private storage on your phone. If Android's backup is turned on, Google keeps a copy of them for you (Section 5.7). With Plus you can also save them to a file yourself (Section 5.8). We never receive any of it.</td></tr>
            <tr><td>Does the App require an account, subscription, or cloud sync?</td><td><strong>No.</strong> The App has no accounts, no subscription, and no cloud sync of its own.</td></tr>
            <tr><td>Do we see your payment details?</td><td><strong>No.</strong> Adhan Alarm Plus is an optional one-time purchase that Google Play handles entirely (Section 5.6).</td></tr>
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
            <tr><td><strong>Prayer completion history &amp; excused pause days</strong></td><td>Tracking which of the five obligatory prayers you have marked as done each day, remembering which past-prayer check-in prompts you dismissed, and optionally recording excused/Haid pause days (including active pause start date, backfilled pause dates, and whether alerts are muted, silent visual-only, or kept normal during a pause) to protect streaks and adjust Adhan alarms locally. With Plus, also how many prayers you still want to make up, if you enter that</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7). We never receive it, and there is no medical tracking</td></tr>
            <tr><td><strong>Fasting log</strong> (only if you use it)</td><td>Showing which days of Ramadan you marked as fasted or not fasted, and counting the fasts you want to make up, including a number you enter for earlier years. The App never asks for a reason. It only suggests the days of an excused/Haid pause as not fasted, and you decide</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7). We never receive it</td></tr>
            <tr><td><strong>Your mosque's timetable</strong> (only if you use <em>Match My Masjid</em>)</td><td>Finding the calculation method whose times come closest to the Adhan times you enter</td><td>Compared on your device and not saved. Only the method and the minute corrections you accept are kept, as preferences</td></tr>
            <tr><td><strong>App preferences &amp; appearance</strong></td><td>Remembering onboarding completion, chosen display language (or <em>Follow Device</em>, plus a device-local Android 13+ language sync marker in <code>noBackupFilesDir/app_locale</code>), theme mode (<code>Deep Sanctuary</code>, <code>Daylight Linen</code>, <code>Parchment Sepia</code>, <code>Follow System</code>, or <code>Auto by Prayer</code>), Arabic prayer-name subtitles, calculation method, Asr juristic school, high-latitude Fajr and Isha rule, Hijri offset, the Ramadan and Eid dates you choose, which Ramadan cards you closed, manual minute offsets, Pre-Adhan lead time, Still Time reminder, Suhoor alarm time, your own reminders for each prayer, your wake-up for Fajr, the times of your mosque, the look of your widgets, foreground 10-second countdown cue sound/vibration choices, ongoing next-prayer pin toggle, special-prayer reminder toggle (Eid &amp; local eclipses), and calm review-prompt cooldown timestamps</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7)</td></tr>
            <tr><td><strong>Prayer visibility &amp; notification preferences</strong></td><td>Remembering which voluntary times are shown, which alerts are active, your chosen sound/alarm/vibration/silent mode per prayer, which prayers may ring although the phone is on silent, and whether you finished the notification setup wizard</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7)</td></tr>
            <tr><td><strong>Adhan Alarm Plus state</strong> (product ID, whether a payment is pending, time and result of the last check, and when you closed the banner in Settings)</td><td>Keeping Plus unlocked at once and without internet</td><td>Saved in the App's private storage on your device, and in Android's backup if it is on (Section 5.7). Never sent to us</td></tr>
            <tr><td><strong>Cached prayer times, scheduled alarms &amp; home screen widget snapshot</strong></td><td>Showing prayer times when offline, displaying the next prayer, the times of the day and, on some widgets, your place, the Hijri date, and the prayers you marked as done or still want to make up on your Android home screen, and triggering Adhan/reminder notifications on time</td><td>Saved only in the App's private storage and Android's local AlarmManager / AppWidget. The list of coming alarms includes your coordinates and place name, the settings your alerts depend on (such as the calculation method, the Suhoor alarm, and the first and last days of Ramadan), whether and how alerts are paused, what became of the alerts of the past 7 days, prayers you marked as done in the past seven days, so that you are not reminded of them, those marked in a notification until the App has added them to your history, the date on which you last pressed <em>I'm awake</em>, until when your phone is kept quiet for your prayer and how long you need for it, your time zone when your place was set and other time zones you were told about, and whether you told the App that your phone's own auto-start setting is on. It is kept in storage that Android can open before you first unlock the phone after a restart, so that alarms still ring, and it is left out of Android's backups.</td></tr>
            <tr><td><strong>Duha, Qiyam/night thirds, forbidden/Makruh windows, Eid windows &amp; local eclipse visibility</strong></td><td>Offline prayer-time calculations and occasional-prayer guides/reminders (including solar eye-safety warning) using the bundled astronomical catalog</td><td>Calculated locally on your device from your location/date and the bundled catalog; never sent anywhere</td></tr>
            <tr><td><strong>Device time and time zone</strong></td><td>Clock display, greeting, countdowns, Hijri date, local notification schedules, and telling you when your phone is in another time zone than the place of your prayer times. This doesn't use your location</td><td>Stays on your device</td></tr>
            <tr><td><strong>Backup file</strong> (Plus, only when you tap <strong>Save a backup</strong> or <strong>Restore from a backup</strong>)</td><td>Moving your data to another phone, or keeping a copy</td><td>Written to the App's own temporary folder, handed to the app you choose in Android's share sheet, and then deleted there. When you restore, the App reads only the file you pick (Section 5.8)</td></tr>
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

      <h3>5.6 Adhan Alarm Plus</h3>
      <p>Adhan Alarm Plus is an optional one-time purchase in three options with the same features (Khair, Barakah, Ihsan).</p>
      <ul>
        <li><strong>Payment:</strong> Google Play Billing handles payment, receipts, taxes, restoring, and refunds under Google's privacy policy. We never receive your card, bank, or billing details. The App only learns which Plus product your Google account owns and the status of that purchase. It does not store your purchase token, order ID, name, or email.</li>
        <li><strong>When the App contacts Google Play for this:</strong> when you open the Plus page or tap <em>Restore purchase</em>. If you own Plus or a payment is pending, it also checks again from time to time: at most about every 6 hours, every 15 minutes after a check without an answer, and every 2 minutes while a payment is pending. If you never open the Plus page, the App never starts Google Play Billing.</li>
      </ul>

      <h3>5.7 Android's backup</h3>
      <p>Android can back up the data of your apps, so that a new phone gets it back. If you have turned this on, your settings (with your reminders and the times of your mosque), chosen or last location, prayer history, fasting log, excused/Haid pause records, the prayers you still want to make up, and the state of Plus are part of the backup, which <strong>Google</strong> keeps in your Google account under its own privacy policy. They can also move directly from your old phone to a new one while you set it up. The list of coming alarms and the widget's snapshot are left out.</p>
      <p>We have no access to any backup. To keep the App's data out of it, turn off the backup in Android's settings, usually under <em>Settings → Google → Backup</em>. This applies to all apps, and you can delete an existing backup there or in Google Drive.</p>

      <h3>5.8 Backup files that you save</h3>
      <p>With Adhan Alarm Plus you can save your data to a file. It holds the date, the App's version, your settings (with your reminders and your wake-up for Fajr), the place you picked by hand, your completed prayers, your fasting log, the Ramadan and Eid dates you chose, excused/Haid pause days, the times of your mosque, and the prayers you still want to make up. It does not hold a location found by GPS, whether a pause is running, or anything about your purchase.</p>
      <p>You choose in Android's share sheet where the file goes, such as a folder, a cloud drive or an email. From then on the privacy policy of that app or service applies. The App sends the file nowhere by itself, and we never receive it. When you restore, a copy that Android makes of the file you pick is deleted again. <strong>The file is not encrypted</strong>: whoever can open it can read it, so keep it in a private place.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Device Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why the App uses it</th></tr></thead>
          <tbody>
            <tr><td>Location (<code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>)</td><td>To detect your location for accurate prayer times. Android asks for your consent, and you can revoke it at any time in <em>Android Settings → Apps → Adhan Alarm → Permissions</em> or switch to a manually picked map location.</td></tr>
            <tr><td>Google Play purchases (<code>com.android.vending.BILLING</code>)</td><td>To buy or restore Adhan Alarm Plus, if you choose to (Section 5.6).</td></tr>
            <tr><td>Internet &amp; network state (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>)</td><td>To look up place names, load map tiles and search for addresses when you open the map picker, show Google Maps inside the App if your device has neither the Maps app nor a browser, and check for app updates.</td></tr>
            <tr><td>Notifications (<code>POST_NOTIFICATIONS</code>)</td><td>To display Adhan and prayer reminder notifications (Android 13+).</td></tr>
            <tr><td>Exact alarms (<code>SCHEDULE_EXACT_ALARM</code>)</td><td>To deliver prayer time alarms at the exact minute each prayer begins, and the optional reminders, the Suhoor alarm and the wake-up for Fajr at the time you chose. Android then shows the next prayer, Suhoor alarm or wake-up call as your next alarm.</td></tr>
            <tr><td>Do Not Disturb (<code>ACCESS_NOTIFICATION_POLICY</code>)</td><td>Only for <em>Quiet during Salah</em>, a feature of Adhan Alarm Plus for Android 10 and later: to keep your phone quiet for the minutes you asked for, and to end that again. Android asks for your consent the first time you use it, and you can revoke it at any time in Android Settings. The App adds its own Do Not Disturb rule and doesn't change yours. It only sees whether Do Not Disturb is on, and doesn't read your notifications, calls or contacts. Android itself decides which calls are from your starred contacts.</td></tr>
            <tr><td>Run at startup (<code>RECEIVE_BOOT_COMPLETED</code>)</td><td>To restore prayer alarms after your phone restarts, even before you unlock it.</td></tr>
            <tr><td>Prevent phone from sleeping &amp; vibrate (<code>WAKE_LOCK</code>, <code>VIBRATE</code>)</td><td>To wake the screen and vibrate when a scheduled prayer, Suhoor alarm or wake-up call fires, and for optional foreground 10-second countdown vibration cues.</td></tr>
            <tr><td>Foreground service (<code>FOREGROUND_SERVICE</code>)</td><td>Declared by software libraries the App includes. The App itself runs no foreground service.</td></tr>
          </tbody>
        </table>
      </div>
      <p>In addition, the optional notification reliability wizard can open your device's <strong>Battery optimization</strong> and OEM Auto-Start settings so you can exempt the App if your manufacturer suppresses background alarms.</p>
      <p>Legacy Android storage declarations (<code>READ_EXTERNAL_STORAGE</code>, <code>WRITE_EXTERNAL_STORAGE</code>) come from the map library, for older Android versions. The App never asks you for them, and does not browse or read your gallery or personal files. It only writes its own schedule images and backup files to its private temporary folder, and reads a backup file that you pick yourself.</p>
      <p>The App does <strong>not</strong> ask for runtime access to background location (<code>ACCESS_BACKGROUND_LOCATION</code>), contacts, camera, microphone, photos/media library, call logs or SMS.</p>
    </section>

    <section aria-labelledby="privacy-retention">
      <h2 id="privacy-retention">7. Data Retention and Deletion</h2>
      <ul>
        <li><strong>Locally saved preferences, location cache, prayer tracker history, fasting log, excused/Haid pause records, and home screen widget snapshot</strong> remain on your device until you change or delete them. To remove all local data, uninstall the App or go to <em>Android Settings → Apps → Adhan Alarm → Storage → Clear storage</em>. If you bought Plus, <em>Restore purchase</em> brings it back. A copy in Android's backup stays until it is deleted there (Section 5.7).</li>
        <li><strong>Backup files</strong> stay where you saved them until you delete them there. The App's own temporary copy is deleted when the share sheet closes or at the next share.</li>
        <li><strong>Shared schedule PNG images</strong> written to the App's temporary folder are removed when Android needs the space, when you clear the App's cache or storage, or when you uninstall it.</li>
        <li><strong>Emails you send us</strong> are kept only as long as needed to reply and are then deleted unless required by law.</li>
        <li><strong>Purchase records</strong> (receipts, payment method, and order history) are kept by Google Play under Google's policies.</li>
        <li><strong>Data processed by third parties</strong> (Google, OpenStreetMap, komoot) is retained under their respective privacy policies.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">8. Your Rights</h2>
      <p>Depending on where you live, you may have rights over your personal data—including access, correction, deletion, restriction or objection to processing, data portability and withdrawing consent—under Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022), the EU/UK GDPR, and US state laws such as the CCPA/CPRA.</p>
      <p>Because we do not collect or store your personal data on our servers, you are in direct control of all locally stored app data and permissions in Android Settings. For data handled by third parties (Google, OpenStreetMap, komoot), please contact them directly. For any email correspondence you sent us, contact us (Section 10).</p>
      <p>We do <strong>not sell or share</strong> personal information as those terms are defined under the CCPA/CPRA. You also have the right to lodge a complaint with your local data-protection authority.</p>
    </section>

    <section aria-labelledby="privacy-security">
      <h2 id="privacy-security">9. Security, Children and International Transfers</h2>
      <ul>
        <li><strong>Security:</strong> Requests to Google Play use encrypted HTTPS connections, and local data is stored in Android's sandboxed App storage. No method of internet transmission or electronic storage is 100% secure.</li>
        <li><strong>Children:</strong> the App is a general-audience Islamic worship utility suitable for Muslims of all ages. We do not knowingly collect personal data from anyone, including children.</li>
        <li><strong>International transfers:</strong> we do not transfer your data because we do not collect it on our servers. Third-party services you interact with (such as Google, OpenStreetMap, and komoot) may process requests in other countries under their own safeguards.</li>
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
