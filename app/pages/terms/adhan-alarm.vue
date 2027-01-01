<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = String(runtimeConfig.public.siteUrl).replace(/\/+$/, "") + "/terms/adhan-alarm";
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Adhan Alarm Terms of Use | TARRA Soft";
const description = "Read the terms for Adhan Alarm, including offline prayer-time calculations, notifications, location use, third-party services and acceptable use.";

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
    title="Terms of Use"
    eyebrow="TARRA SOFT / ADHAN ALARM / TERMS"
    description="These Terms govern your use of Adhan Alarm for offline prayer times, Adhan alerts, prayer tracking and related worship utilities."
    last-updated="January 1, 2027"
    last-updated-date="2027-01-01"
    app-name="Adhan Alarm"
    application-id="com.tarra.adhan"
  >
    <p><strong>Applies to:</strong> Adhan Alarm (formerly Adhan Notifier, <code>com.tarra.adhan</code>) for Android.</p>
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>These Terms of Use ("<strong>Terms</strong>") are an agreement between you and <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia. They govern your use of the Adhan Alarm mobile application (the "<strong>App</strong>").</p>
    <p>By installing or using the App you agree to these Terms. Our <NuxtLink to="/privacy/adhan-alarm">Privacy Policy</NuxtLink> explains how the App handles information. If you do not agree, please do not use the App.</p>

    <section aria-labelledby="terms-app">
      <h2 id="terms-app">1. The App</h2>
      <p>Adhan Alarm provides daily and monthly Islamic prayer times (calculated offline on your device), schedules local Adhan and reminder notifications and an optional Suhoor alarm in Ramadan, offers an optional foreground 10-second countdown cue and ongoing next-prayer status pin, and includes a free Android home-screen next-prayer widget. It also lets you track your five daily obligatory prayers (with an optional local excused/Haid pause mode), keep an optional log of your Ramadan fasts and the fasts to make up, compare the App's times with your mosque's timetable, review Duha, Qiyam/night thirds, forbidden/Makruh windows, Eid al-Fitr/Eid al-Adha prayer windows and locally visible solar/lunar eclipse times, export a timetable of the month or of Ramadan as an image, and locate nearby mosques. The App is <strong>free</strong>, has <strong>no ads</strong>, requires <strong>no account</strong>, and contains <strong>no Play Billing or subscription</strong> in this release.</p>
    </section>

    <section aria-labelledby="terms-licence">
      <h2 id="terms-licence">2. Licence to Use the App</h2>
      <p>We grant you a personal, non-exclusive, non-transferable, revocable licence to install and use the App on devices you own or control, for your own non-commercial use, in line with these Terms and the <a href="https://play.google.com/about/play-terms/" target="_blank" rel="noopener noreferrer">Google Play Terms of Service</a>.</p>
      <p>You agree <strong>not</strong> to:</p>
      <ul>
        <li>copy, modify, resell, rent or redistribute the App, or publish modified versions of it;</li>
        <li>reverse-engineer or decompile the App, except where the law expressly allows it;</li>
        <li>use the App in any unlawful way, or in a way that harms the App, other users or us.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-accuracy">
      <h2 id="terms-accuracy">3. Prayer Times, Hijri Dates and Notification Accuracy</h2>
      <p><strong>Please read this section carefully.</strong></p>
      <ul>
        <li><strong>Prayer timetables, Hijri dates, Eid windows, and local eclipses</strong> are calculated on your device using standard astronomical formulas and a bundled offline eclipse catalog, based on your coordinates and chosen calculation method. Local prayer times, Eid congregation start times, local eclipse visibility, and Hijri month start dates (including Ramadan, Eid al-Fitr, Eid al-Adha, Imsak, and Fajr/Isha twilight angles) can vary by region, official moonsighting (<em>rukyatul hilal</em>), and school of Islamic jurisprudence (<em>madhhab</em>). You can choose the dates of your first fast and of Eid al-Fitr, apply a local Hijri offset (<code>±2 days</code>), choose among regional calculation methods and Shafi'i/Hanafi Asr schools, and set manual minute offsets in Settings. Until you choose, the App uses calculated dates, or the date of the national calendar where it knows it, which may differ by a day or more from those of your community. <em>Match My Masjid</em> suggests the closest calculation method from the times you enter; it is an estimate, and your mosque's own timetable comes first. Eclipse visibility/times from the bundled 2025–2075 catalog are best-effort astronomical estimates and may differ slightly by location; the App is not an official astronomy authority. Never look directly at the Sun during a solar eclipse without certified ISO 12312-2 solar viewing glasses.</li>
        <li><strong>Notifications and alarms depend on your phone.</strong> Android power-saving features (Doze mode, battery optimization, Do Not Disturb, muted volume, revoked permissions, or manufacturer-specific background restrictions on Xiaomi, Oppo, Vivo, Huawei, Samsung, and similar devices) can delay or prevent scheduled notifications from ringing. If you turn them on, the Suhoor alarm and the <em>Adhan on a silent phone</em> setting use the alarm volume and can ring while your phone is on silent, on vibrate, or in Do Not Disturb; whether they do depends on your phone's settings, and they stay silent if the alarm volume is off. Do not rely on the App alone to wake you for Suhoor or to tell you when a fast begins or ends. The optional foreground countdown cue only plays while the App is open, and the home-screen widget updates on a best-effort schedule. You are responsible for enabling the required notification, exact-alarm, and battery settings if you rely on alerts.</li>
        <li><strong>Worship aid, not a religious ruling.</strong> The App—including its prayer descriptions, rak'ah counts, timetables, Duha/Qiyam/forbidden-window hints, Eid/eclipse prayer guides, fasting log, and alarms—is a <strong>convenience aid</strong>. It is not a <em>fatwa</em>, religious authority, or guaranteed alarm service. Whenever possible, verify prayer times, eclipse visibility, and Ramadan/Eid start/end times with your local mosque, religious council, or a qualified scholar. The fasting log only counts the days you enter. Ask a qualified scholar which fasts you have to make up.</li>
      </ul>
      <p>Do <strong>not</strong> rely on the App for safety-critical scheduling, medical reminders or anything where a missed or delayed alarm could cause harm.</p>
    </section>

    <section aria-labelledby="terms-third-party">
      <h2 id="terms-third-party">4. Third-Party Services</h2>
      <ul>
        <li><strong>OpenStreetMap &amp; Photon by komoot</strong> supply map tiles and address search when you pick a location manually on the map.</li>
        <li><strong>Find Nearest Mosque</strong> opens Google Maps. On devices without the Maps app or a browser, the App falls back to an in-app Google Maps page; Google may process location (only if you allow it on that page) and cookies under its own policies. We do not verify whether a mosque listed there exists, is open or is accurately placed.</li>
        <li><strong>Location and place names</strong> come from your device and its location/geocoding services, usually Google's.</li>
        <li><strong>Google Play</strong> provides the App, in-app updates and in-app reviews under Google's terms.</li>
        <li><strong>Qibla Locator, Dhikr Counter and Qur'an Recite</strong> are separate TARRA Soft apps with their own terms and privacy policies.</li>
      </ul>
      <p>We do not control and are not responsible for third-party websites, APIs, services, or content. You need your own device and internet connection, and your carrier or ISP may charge you for data.</p>
    </section>

    <section aria-labelledby="terms-donations">
      <h2 id="terms-donations">5. Donations</h2>
      <p>The gift button opens our page on <strong>SociaBuzz</strong>, where you can voluntarily support the development of the App if you wish.</p>
      <ul>
        <li>A donation is <strong>voluntary</strong>. It does not unlock any feature, and the App works the same without it.</li>
        <li>It supports the developer. It is <strong>not</strong> <em>zakat</em>, <em>sadaqah</em> to a charity, <em>infaq</em> or <em>waqf</em> passed on to others, and it is not a charitable contribution for tax purposes.</li>
        <li>Payments are processed by SociaBuzz under its own terms. We do not receive your payment details. Please direct payment questions to SociaBuzz first, or contact us if you donated by mistake.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-ip">
      <h2 id="terms-ip">6. Intellectual Property</h2>
      <p>The App, including its code, layout and name, belongs to TARRA Soft or its licensors and is protected by law. Third-party Adhan recordings, icons, fonts, map data and libraries remain the property of their respective owners and are used under their licences (see attributions in the App repository).</p>
    </section>

    <section aria-labelledby="terms-feedback">
      <h2 id="terms-feedback">7. Feedback</h2>
      <p>If you send us suggestions or feedback, you allow us to use them to improve the App without any obligation to you.</p>
    </section>

    <section aria-labelledby="terms-disclaimers">
      <h2 id="terms-disclaimers">8. Disclaimers</h2>
      <p>To the maximum extent permitted by law, the App is provided <strong>"as is" and "as available"</strong>. While we work carefully to keep it accurate and reliable, we do not guarantee that:</p>
      <ul>
        <li>the prayer times, Hijri dates, Duha/Qiyam/forbidden windows, Eid windows, eclipse times, place names or nearby mosques shown are always exact;</li>
        <li>the home-screen widget countdown or scheduled Adhan/reminder notifications or alarms will update or fire on time on every device or Android version;</li>
        <li>the App or third-party APIs will be uninterrupted or error-free.</li>
      </ul>
      <p>Haid/excused pause mode affects local tracking streaks and, if you choose a mute or silent setting, suppresses Adhan alarm sound while paused; it is your responsibility to choose the alert behavior that suits your circumstances. Your prayer tracker history, fasting log, excused pause records, preferences, and widget snapshot are stored on your device, so clearing app storage or uninstalling the App will erase them, unless a backup of your phone still has a copy.</p>
      <p>This does not affect any statutory warranty or consumer right that cannot be excluded under the law that applies to you.</p>
    </section>

    <section aria-labelledby="terms-liability">
      <h2 id="terms-liability">9. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, TARRA Soft will not be liable for indirect, incidental, special, or consequential damages arising from your use of, or inability to use, the App (including missed prayers, delayed alarms, inaccurate eclipse/Eid estimates, or loss of local tracker history, fasting log, excused pause records, preferences, or widget data). Because the App is free, our total liability for any claim relating to it is limited to USD 10.</p>
      <p>Nothing in these Terms limits liability that cannot be limited by law, such as liability for fraud, or for death or personal injury caused by negligence.</p>
    </section>

    <section aria-labelledby="terms-ending">
      <h2 id="terms-ending">10. Changes and Ending These Terms</h2>
      <ul>
        <li>We may update, change or discontinue the App or any of its features.</li>
        <li>We may update these Terms and will revise the "Last updated" date above. For material changes, we will provide notice in the App or on its Google Play listing before they take effect. Continued use after that means you accept the updated Terms.</li>
        <li>You may stop using the App at any time by uninstalling it. We may end your licence if you seriously breach these Terms. Sections 3, 5, 6, 8, 9 and 11 continue to apply afterwards.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-law">
      <h2 id="terms-law">11. Governing Law and Disputes</h2>
      <ul>
        <li><strong>Governing law:</strong> these Terms are governed by the laws of the <strong>Republic of Indonesia</strong>, without affecting any mandatory consumer-protection rights under the law of the country where you live.</li>
        <li><strong>Resolving disputes:</strong> we always prefer to resolve concerns amicably (<em>musyawarah</em>), so please contact us first. If a dispute cannot be resolved within 30 days, it may be brought before the competent court in <strong>Malang, Indonesia</strong>, unless your local consumer law entitles you to bring proceedings in your own courts.</li>
        <li><strong>Severability and entire agreement:</strong> if any part of these Terms is found unenforceable, the rest remains in effect. These Terms, the Privacy Policy and the Google Play Terms of Service together form the entire agreement about the App.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-contact">
      <h2 id="terms-contact">12. Contact</h2>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></li>
        <li><strong>Post:</strong> TARRA Soft, Jl. Cakalang 253A, Malang, East Java, Indonesia</li>
      </ul>
    </section>

    <p class="legal-bismillah">May Allah accept your prayers. Āmīn.</p>
  </LegalDocumentShell>
</template>
