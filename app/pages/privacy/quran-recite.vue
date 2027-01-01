<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = `${String(runtimeConfig.public.siteUrl).replace(/\/+$/, "")}/privacy/quran-recite`;
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Qur'an Recite Privacy Policy | TARRA Soft";
const description = "Learn what Qur'an Recite stores on your phone, which services it connects to for recitations and Plus purchases, and how your privacy is protected.";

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
    description="Assalamu'alaikum. Qur'an Recite has no account, no ads and no analytics. It does not collect or sell your personal data. What you do in the app stays on your phone."
    last-updated="January 1, 2027"
    last-updated-date="2027-01-01"
    app-name="Qur'an Recite"
    application-id="com.tarra.alquran"
  >
    <p class="legal-bismillah">Assalamu'alaikum.</p>
    <p>This policy explains what Qur'an Recite ("the <strong>App</strong>") does with information about you. In short: <strong>the App has no account, no ads and no analytics, and it does not collect or sell your personal data.</strong> What you do in the App stays on your phone.</p>
    <p>The App is published by <strong>TARRA Soft</strong>, Jl. Cakalang 253A, Malang, East Java, Indonesia ("<strong>we</strong>", "<strong>us</strong>").</p>

    <section aria-labelledby="privacy-device-storage">
      <h2 id="privacy-device-storage">1. Information Stored on Your Phone</h2>
      <p>The App saves these items in its own storage on your device so it can remember your place and preferences:</p>
      <ul>
        <li><strong>Your settings:</strong> Qur'an translation, app language choice, reciter, favorite reciters and sound quality, Arabic font, Arabic and translation text sizes, volume, theme, repeat mode and count, speed, whether swiping between surahs moves playback, whether playback pauses at selected signs and which signs pause it, daily goal and streak visibility preference, and whether translation and transliteration are shown.</li>
        <li><strong>Your progress:</strong> the last surah and verse you read, your saved (bookmarked) verses, and your reading and listening statistics (unique verses read or listened to, daily reading/listening history, best streak, milestones, completed khatams, and first-read date).</li>
        <li><strong>Your notes and reminders:</strong> your verse notes, custom reminders and Friday reminder, and the place, reciter and speed of your last recitation.</li>
        <li><strong>Qur'an Recite Plus:</strong> if you buy Plus or start to, the App remembers which Plus product it is, whether a payment is still pending, and when Google Play last confirmed it. The App also remembers when it last showed you an invitation to Plus. It never stores payment details.</li>
        <li><strong>Your notification choices:</strong> whether the App has asked for notification permission, and the date of the last scheduling together with the language and translation used for the notifications.</li>
        <li><strong>Recitations:</strong> recitations you play or download, and the next verse queued while one plays, saved as audio files so they play without internet. Recitations marked "Available offline for up to 7 days", such as Yasser Al-Dosari's, are deleted from your phone when that time is over, because their provider asks for it; the others stay until you remove them. You can see and remove all of them in <em>Settings → Recitation &amp; more → Downloaded recitations</em>.</li>
        <li><strong>App usage preferences:</strong> whether you have finished onboarding and the App tour, which lessons you have finished, whether you have seen the reading-signs tip, and when the App last asked you for a review.</li>
        <li><strong>Recovery copy:</strong> if the App ever can't read your saved statistics, notes, reminders or last recitation, a copy of what was stored, so that it isn't lost.</li>
      </ul>
      <p>This information is never sent to us or to anyone else. It is removed when you clear the App's storage or uninstall the App. You can also reset your statistics in the App (<em>My Statistics → Start over</em>). If you use Android's own device backup, Google may include the App's data, without the saved recitations, in that backup under Google's terms.</p>

      <h3>Backups You Make</h3>
      <p>With Qur'an Recite Plus you can save a copy of your progress, saved verses, notes, reminders and settings to a file. The App creates it on your phone and it goes only where you send it. We can't see it. It isn't encrypted, so keep it somewhere you trust, especially if your notes are private. It never contains your purchase or your downloaded recitations. When you restore a backup, the App reads only the file you pick.</p>
    </section>

    <section aria-labelledby="privacy-read-not-stored">
      <h2 id="privacy-read-not-stored">2. Information the App Reads but Does Not Keep</h2>
      <p>The App reads your phone's language as the default for the App language (English, Indonesian, Russian, Malay, Turkish, French, German, Kazakh, Urdu or Arabic), unless you picked one in the App (<em>Settings → Reading → App Language</em>) or in Android's settings, and to choose a matching Qur'an translation on a new install. It reads your phone's region to write dates the way you are used to, and to show our standard price for Plus in rupiah or US dollars until Google Play gives its own. It also reads whether you are connected to the internet, whether notifications are allowed, whether Android will pause the App when it goes unused, and the App's own version number, to show them in Settings or when a recitation can't load. None of this is kept or sent anywhere.</p>
    </section>

    <section aria-labelledby="privacy-internet">
      <h2 id="privacy-internet">3. Internet Connections</h2>
      <p>The Qur'an text, all 56 translations, the translators' notes, the texts about surahs and verses, the Hijaiyah letter sounds and the Asma'ul Husna pronunciations are built into the App and work offline. The App connects to the internet only to:</p>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Purpose</th><th>Service</th></tr></thead>
          <tbody>
            <tr><td>Streaming and downloading verse-by-verse recitations (a verse already saved on your phone plays without connecting)</td><td>Islamic Network CDN (<code>cdn.islamic.network</code>)</td></tr>
            <tr><td>Streaming the recitations marked "Available offline for up to 7 days", such as Yasser Al-Dosari's, if the version of the App you use offers any (a verse you played is kept on your phone for up to 7 days)</td><td>EveryAyah (<code>everyayah.com</code>), operated by Quran Foundation</td></tr>
            <tr><td>Showing Plus prices, and buying, restoring or checking Qur'an Recite Plus (Section 4)</td><td>Google Play</td></tr>
          </tbody>
        </table>
      </div>
      <p>As with any internet request, these services receive your device's IP address and basic technical details (for example the type of request). The App attaches no account, identifier or history to its requests for recitations; each request names only the audio file being fetched. Each service's own privacy policy applies to what it logs.</p>
    </section>

    <section aria-labelledby="privacy-plus">
      <h2 id="privacy-plus">4. Buying Qur'an Recite Plus</h2>
      <p>Plus is an optional one-time purchase. <strong>Google Play handles the payment</strong>, and <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a> applies to it.</p>
      <ul>
        <li><strong>Payment details:</strong> we never receive your card, bank or other payment details. The App learns only which Plus product your Google account owns and whether it is paid. Google may show us basic order details, such as the order number, product, price, date and country, so that we can help with refunds.</li>
        <li><strong>When the App contacts Google Play about Plus:</strong> when you open the Plus page, buy, or tap <strong>Restore purchase</strong>. If you own Plus, the App also checks now and then when you open it, normally at most every 6 hours, and while a payment is pending at most every 2 minutes. If you have never bought Plus or started to, the App makes no such check unless you open the Plus page.</li>
        <li><strong>If Plus ends,</strong> for example after a refund, the App locks the Plus features but deletes nothing you saved.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-external-links">
      <h2 id="privacy-external-links">5. Things You Choose to Open</h2>
      <p>Some buttons take you outside the App. The App sends nothing about you when you use them:</p>
      <ul>
        <li><strong>Rate the App / reviews:</strong> opens Google Play, or shows Google Play's in-app review prompt (Google's Privacy Policy applies).</li>
        <li><strong>Share a verse, a picture or the App, or save a backup:</strong> opens your phone's share sheet. Only what you choose to share goes to the app you pick.</li>
        <li><strong>Our other apps</strong> (prayer times, Qibla, dhikr counter, zakat): opens that app or its Google Play page.</li>
        <li><strong>Sources and further reading:</strong> hadith references on sunnah.com, the sources of the texts about surahs and verses on quran.com, the translator's notes on QuranEnc.com, and the pages named in the credits (QuranEnc.com, the Tanzil Project, Islamic Network, EveryAyah and Wikimedia Commons) open in your browser.</li>
        <li><strong>Privacy Policy &amp; Terms of Use:</strong> opens these pages on the TARRA Soft website (<code>tarra-soft.vercel.app</code>) in your browser.</li>
        <li><strong>Keep the daily reminders coming:</strong> opens Android's own setting for pausing unused apps.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-notifications">
      <h2 id="privacy-notifications">6. Notifications</h2>
      <p>Daily verse and hadith notifications, and the reminders you set, are scheduled on your phone; no server is involved. While the daily verse or hadith is on, a small task on your phone (Android's WorkManager) runs about once a day to schedule the coming days; it uses no internet and sends nothing. You can turn these two notifications off in the App (<em>Explore → Daily</em>, or <em>Settings → Recitation &amp; more → Progress &amp; reminders → Notifications</em>) or in your phone's settings, which also stops that task.</p>
      <p>While recitations marked "Available offline for up to 7 days" are saved on your phone, a second small task runs about once a day to delete those whose time is over. It too uses no internet and sends nothing, and it ends when none are left.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">7. Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why</th></tr></thead>
          <tbody>
            <tr><td>Internet, network state</td><td>Stream and download recitations, reach Google Play for Plus, and tell you when you're offline.</td></tr>
            <tr><td>Google Play billing</td><td>Buy and restore Qur'an Recite Plus.</td></tr>
            <tr><td>Post notifications (Android 13+, asked)</td><td>Show the daily verse and hadith, and your reminders.</td></tr>
            <tr><td>Run at startup (<code>RECEIVE_BOOT_COMPLETED</code>)</td><td>Keep daily notifications, your reminders and the daily tasks described in Section 6 in place after your phone restarts.</td></tr>
            <tr><td>Foreground service, media playback, wake lock</td><td>Keep recitation playing with the screen off and show the player in the notification and lock screen.</td></tr>
            <tr><td>Launcher badge permissions (added by the notification library)</td><td>Show a count on the App icon on launchers that support it.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does not ask for your location, contacts, camera, microphone, photos or files. Android may give us combined figures through Google Play, such as the number of installs, and crash reports from people who chose to share diagnostics. They don't tell us who you are.</p>
    </section>

    <section aria-labelledby="privacy-children">
      <h2 id="privacy-children">8. Children</h2>
      <p>The App is suitable for readers of every age. Because it collects no personal data from anyone, it collects none from children. Purchases go through Google Play and follow its parental controls.</p>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">9. Your Rights</h2>
      <p>The App sends us no personal data, so there is normally nothing for us to access, correct or delete on your behalf; what you do in the App is on your phone and in your control. Google holds the record of a purchase, and you can manage it in your Google account. If you email us, we use what you write only to answer you. If you have a question or a request under the law that applies to you, for example Indonesia's Personal Data Protection Law (Law No. 27 of 2022) or the EU GDPR, contact us below.</p>
    </section>

    <section aria-labelledby="privacy-changes">
      <h2 id="privacy-changes">10. Changes to This Policy</h2>
      <p>If the App's data practices change, for example a new feature that needs an internet service, we will update this policy, change the date above and describe the change in the release notes before it takes effect.</p>
    </section>

    <section aria-labelledby="privacy-contact">
      <h2 id="privacy-contact">11. Contact</h2>
      <p>Questions about this policy: <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></p>
      <p>For the terms governing your use of Qur'an Recite, see the <NuxtLink to="/terms/quran-recite">Qur'an Recite Terms of Use</NuxtLink>.</p>
    </section>

    <p class="legal-bismillah">JazakAllahu khairan for reading and listening with us.</p>
  </LegalDocumentShell>
</template>
