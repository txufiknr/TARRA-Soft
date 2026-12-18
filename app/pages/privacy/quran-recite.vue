<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = `${String(runtimeConfig.public.siteUrl).replace(/\/+$/, "")}/privacy/quran-recite`;
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Qur'an Recite Privacy Policy | TARRA Soft";
const description = "Learn how Qur'an Recite handles app settings, reading progress, saved verses, recitation audio, notifications and the limited third-party connections needed for optional features.";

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
    eyebrow="TARRA SOFT / QUR'AN RECITE / PRIVACY"
    description="Assalamu'alaikum. Qur'an Recite has no account, no ads and no analytics. It does not collect or sell your personal data. What you do in the app stays on your phone, except for the limited technical requests needed to stream or download audio and open services you choose."
    last-updated="December 18, 2026"
    last-updated-date="2026-12-18"
    app-name="Qur'an Recite"
    application-id="com.tarra.alquran"
  >
    <p class="legal-bismillah">Assalamu'alaikum.</p>
    <p>This policy explains what Qur'an Recite ("the <strong>App</strong>") does with information about you. In short: <strong>the App has no account, no ads and no analytics, and it does not collect or sell your personal data.</strong> What you do in the App stays on your phone.</p>
    <p>The App is published by <strong>TARRA Soft</strong>, Jl. Cakalang 253A, Malang, East Java, Indonesia ("<strong>we</strong>", "<strong>us</strong>").</p>
    <p><strong>Applies to:</strong> Qur'an Recite for Android (package <code>com.tarra.alquran</code>).</p>

    <section aria-labelledby="privacy-device-storage">
      <h2 id="privacy-device-storage">1. Information Stored on Your Phone</h2>
      <p>The App saves these items in its own storage on your device so it can remember your place and preferences:</p>
      <ul>
        <li><strong>Your settings:</strong> Qur'an translation, reciter, Arabic font, text size, volume, theme, repeat mode and count, speed, pause at waqf marks, and whether translation and transliteration are shown.</li>
        <li><strong>Your progress:</strong> the last surah and verse you read, the verses you have finished playing, your saved (bookmarked) verses, and listening statistics such as the date you first pressed play and time spent listening.</li>
        <li><strong>Your notification choices:</strong> whether the app has asked for notification permission, and the date of the last scheduling together with the language and translation used for the notifications.</li>
        <li><strong>Recitations:</strong> recitations you play or download, and the next verse queued while one plays, saved as audio files so they play without internet. You can see and remove them in <em>Settings → Recitation &amp; more → Downloaded recitations</em>.</li>
        <li><strong>App usage preferences:</strong> whether you have finished onboarding and the app tour, which lessons you have finished, whether you have seen the reading-signs tip, and when the app last asked you for a review.</li>
      </ul>
      <p>This information is never sent to us or to anyone else. It is removed when you clear the App's storage or uninstall the App. You can also reset your statistics in the App (<em>Statistics → Reset counter</em>). If you use Android's own device backup, Google may include the App's data in that backup under Google's terms.</p>
    </section>

    <section aria-labelledby="privacy-read-not-stored">
      <h2 id="privacy-read-not-stored">2. Information the App Reads but Does Not Keep</h2>
      <p>The App reads your phone's language (or the app language you chose in Android's settings) to choose the App language (English or Indonesian) and, on a new install, a matching Qur'an translation. It also reads whether you are connected to the internet, whether notifications are allowed, whether Android will pause the App when it goes unused, and the App's own version number, to show them in Settings or when a recitation can't load. None of this is kept or sent anywhere.</p>
    </section>

    <section aria-labelledby="privacy-internet">
      <h2 id="privacy-internet">3. Internet Connections</h2>
      <p>The Qur'an text, all 45 translations and the Hijaiyah letter sounds are built into the App and work offline. The App connects to the internet only to:</p>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Purpose</th><th>Service</th></tr></thead>
          <tbody>
            <tr><td>Streaming and downloading verse-by-verse recitations (a verse already saved on your phone plays without connecting)</td><td>Islamic Network CDN (<code>cdn.islamic.network</code>)</td></tr>
            <tr><td>Vowel-mark (harakat) example sounds in the Arabic lessons</td><td>GitHub (<code>github.com</code>)</td></tr>
            <tr><td>Pronunciations of the 99 names</td><td>Wikimedia Commons (<code>upload.wikimedia.org</code>); recordings by Mohammed Sadiq (GraphicJunction.com), CC BY-SA 4.0</td></tr>
          </tbody>
        </table>
      </div>
      <p>As with any internet request, these services receive your device's IP address and basic technical details (for example the type of request). The App attaches no account, identifier or history to these requests; each request names only the audio file being fetched. Their own privacy policies apply to what they log.</p>
    </section>

    <section aria-labelledby="privacy-external-links">
      <h2 id="privacy-external-links">4. Things You Choose to Open</h2>
      <p>Some buttons take you outside the App. The App sends nothing about you when you use them:</p>
      <ul>
        <li><strong>Rate the App / reviews:</strong> opens Google Play, or shows Google Play's in-app review prompt (Google's privacy policy applies).</li>
        <li><strong>Share a verse or the App:</strong> opens your phone's share sheet. Only the text you choose to share goes to the app you pick.</li>
        <li><strong>Our other apps</strong> (prayer times, Qibla, dhikr counter, zakat): opens that app or its Google Play page.</li>
        <li><strong>Sources and further reading:</strong> hadith references on sunnah.com, Wikipedia pages in the lessons and the credit page of the Asma'ul Husna recordings open in your browser.</li>
        <li><strong>Privacy policy:</strong> opens this policy on TermsFeed in your browser.</li>
        <li><strong>Keep the daily reminders coming:</strong> opens Android's own setting for pausing unused apps.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-notifications">
      <h2 id="privacy-notifications">5. Notifications</h2>
      <p>Daily verse and hadith notifications are scheduled on your phone; no server is involved. While at least one of them is on, a small task on your phone (Android's WorkManager) runs about once a day to schedule the coming days; it uses no internet and sends nothing. You can turn the notifications off in the App (the dashboard, or <em>Settings → Recitation &amp; more → Daily reminders → Notifications</em>) or in your phone's settings, which also stops that task.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why</th></tr></thead>
          <tbody>
            <tr><td>Internet, network state</td><td>Stream and download recitations and lesson sounds, and tell you when you're offline.</td></tr>
            <tr><td>Post notifications (Android 13+, asked)</td><td>Show the daily verse and hadith.</td></tr>
            <tr><td>Run at startup (<code>RECEIVE_BOOT_COMPLETED</code>)</td><td>Keep daily notifications and their daily scheduling task in place after your phone restarts.</td></tr>
            <tr><td>Short foreground service (<code>FOREGROUND_SERVICE_SHORT_SERVICE</code>, added by WorkManager)</td><td>Only for urgent background work; the daily notification task doesn't use it.</td></tr>
            <tr><td>Foreground service, media playback, wake lock</td><td>Keep recitation playing with the screen off and show the player in the notification and lock screen.</td></tr>
            <tr><td>Launcher badge permissions (added by the notification library)</td><td>Show a count on the app icon on launchers that support it.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does not ask for your location, contacts, camera, microphone, photos or files.</p>
    </section>

    <section aria-labelledby="privacy-children">
      <h2 id="privacy-children">7. Children</h2>
      <p>The App is suitable for readers of every age. Because it collects no personal data from anyone, it collects none from children.</p>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">8. Your Rights</h2>
      <p>Since we hold no personal data about you, there is nothing for us to access, correct or delete on your behalf; everything is on your phone and in your control. If you have a question or a request under the law that applies to you, for example Indonesia's Personal Data Protection Law (Law No. 27 of 2022) or the EU GDPR, contact us below.</p>
    </section>

    <section aria-labelledby="privacy-changes">
      <h2 id="privacy-changes">9. Changes to This Policy</h2>
      <p>If the App's data practices change, for example a new feature that needs an internet service, we will update this policy, change the date above and describe the change in the release notes before it takes effect.</p>
    </section>

    <section aria-labelledby="privacy-contact">
      <h2 id="privacy-contact">10. Contact</h2>
      <p>Questions about this policy: <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></p>
      <p>For the terms governing your use of Qur'an Recite, see the <NuxtLink to="/terms/quran-recite">Qur'an Recite Terms of Use</NuxtLink>.</p>
    </section>

    <p class="legal-bismillah">JazakAllahu khairan for reading and listening with us.</p>
  </LegalDocumentShell>
</template>
