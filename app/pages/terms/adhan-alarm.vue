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
    last-updated="January 2, 2027"
    last-updated-date="2027-01-02"
    app-name="Adhan Alarm"
    application-id="com.tarra.adhan"
  >
    <p><strong>Applies to:</strong> Adhan Alarm (formerly Adhan Notifier, <code>com.tarra.adhan</code>) for Android.</p>
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>These Terms of Use ("<strong>Terms</strong>") are an agreement between you and <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia. They govern your use of the Adhan Alarm mobile application (the "<strong>App</strong>").</p>
    <p>By installing or using the App you agree to these Terms. Our <NuxtLink to="/privacy/adhan-alarm">Privacy Policy</NuxtLink> explains how the App handles information. If you do not agree, please do not use the App.</p>

    <section aria-labelledby="terms-app">
      <h2 id="terms-app">1. The App</h2>
      <p>Adhan Alarm provides daily and monthly Islamic prayer times (calculated offline on your device), schedules local Adhan and reminder notifications and an optional Suhoor alarm in Ramadan, offers an optional foreground 10-second countdown cue and ongoing next-prayer status pin, and includes a free Android home-screen next-prayer widget. It also lets you track your five daily obligatory prayers (with an optional local excused/Haid pause mode), keep an optional log of your Ramadan fasts and the fasts to make up, compare the App's times with your mosque's timetable, review Duha, Qiyam/night thirds, forbidden/Makruh windows, Eid al-Fitr/Eid al-Adha prayer windows and locally visible solar/lunar eclipse times, export a timetable of the month or of Ramadan as an image, and locate nearby mosques. The App is <strong>free</strong>, has <strong>no ads</strong>, and requires <strong>no account</strong>. An optional one-time upgrade, <strong>Adhan Alarm Plus</strong>, adds further features (Section 5). There is no subscription.</p>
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
        <li><strong>Notifications and alarms depend on your phone.</strong> Android power-saving features (Doze mode, battery optimization, Do Not Disturb, muted volume, revoked permissions, or manufacturer-specific background restrictions on Xiaomi, Oppo, Vivo, Huawei, Samsung, and similar devices) can delay or prevent scheduled notifications from ringing. If you turn them on, the Suhoor alarm, the wake-up for Fajr and the <em>Adhan on a silent phone</em> setting use the alarm volume and can ring while your phone is on silent, on vibrate, or in Do Not Disturb; whether they do depends on your phone's settings, and they stay silent if the alarm volume is off. Do not rely on the App alone to wake you for Suhoor or Fajr, or to tell you when a fast begins or ends. The optional foreground countdown cue only plays while the App is open, and the home-screen widget updates on a best-effort schedule. You are responsible for enabling the required notification, exact-alarm, and battery settings if you rely on alerts.</li>
        <li><strong>Quiet during Salah</strong> (Plus) turns on Do Not Disturb when you tap its button, for the time shown there. Meanwhile your phone doesn't ring for messages or for calls, except for calls from your starred contacts, so you can miss an important one. Alarms still ring. It is made to end by itself, but your phone can prevent that, for example if you force the App to stop or withdraw its permission meanwhile. If your phone stays quiet, turn off Do Not Disturb in Android's settings.</li>
        <li><strong>What you enter yourself stays your responsibility.</strong> <em>Masjid Times</em> (Plus) shows the times you copied from your mosque. The App doesn't get them from the mosque and can't know when it changes them. The <em>Qada Plan</em> (Plus) only counts, and its estimate comes from your own answers.</li>
        <li><strong>Worship aid, not a religious ruling.</strong> The App—including its prayer descriptions, rak'ah counts, timetables, Duha/Qiyam/forbidden-window hints, Eid/eclipse prayer guides, fasting log, Qada Plan, and alarms—is a <strong>convenience aid</strong>. It is not a <em>fatwa</em>, religious authority, or guaranteed alarm service. Whenever possible, verify prayer times, eclipse visibility, and Ramadan/Eid start/end times with your local mosque, religious council, or a qualified scholar. The fasting log only counts the days you enter. Ask a qualified scholar which fasts and prayers you have to make up, and how.</li>
      </ul>
      <p>Do <strong>not</strong> rely on the App for safety-critical scheduling, medical reminders or anything where a missed or delayed alarm could cause harm.</p>
    </section>

    <section aria-labelledby="terms-third-party">
      <h2 id="terms-third-party">4. Third-Party Services</h2>
      <ul>
        <li><strong>OpenStreetMap &amp; Photon by komoot</strong> supply map tiles and address search when you pick a location manually on the map.</li>
        <li><strong>Find Nearest Mosque</strong> opens Google Maps. On devices without the Maps app or a browser, the App falls back to an in-app Google Maps page; Google may process location (only if you allow it on that page) and cookies under its own policies. We do not verify whether a mosque listed there exists, is open or is accurately placed.</li>
        <li><strong>Location and place names</strong> come from your device and its location/geocoding services, usually Google's.</li>
        <li><strong>Google Play</strong> provides the App, in-app updates, in-app reviews, and purchases under Google's terms.</li>
        <li><strong>Qibla Locator, Dhikr Counter and Qur'an Recite</strong> are separate TARRA Soft apps with their own terms and privacy policies.</li>
      </ul>
      <p>We do not control and are not responsible for third-party websites, APIs, services, or content. You need your own device and internet connection, and your carrier or ISP may charge you for data.</p>
    </section>

    <section aria-labelledby="terms-plus">
      <h2 id="terms-plus">5. Adhan Alarm Plus</h2>
      <p>You may upgrade to <strong>Adhan Alarm Plus</strong> through Google Play Billing as a <strong>one-time software purchase</strong>. There is no subscription.</p>
      <ul>
        <li><strong>Optional, and the core stays free:</strong> prayer times, the Adhan and its alerts, the prayer tracker, the Haid pause, the timetables, the Next Prayer widget, and everything else that is free in the App today stay free without it.</li>
        <li><strong>What Plus unlocks:</strong> the features listed on the Plus page of the version you use. The descriptions in the App and on its Google Play listing form part of what you buy.</li>
        <li><strong>Three options, the same features:</strong> <strong>Khair</strong>, <strong>Barakah</strong>, and <strong>Ihsan</strong> unlock exactly the same and differ only in price, so you can choose how much to support independent, ad-free development. One is enough; buying another unlocks nothing more.</li>
        <li><strong>A software purchase, not charity:</strong> it is <strong>not</strong> <em>zakat</em>, <em>sadaqah</em> to a charity, <em>infaq</em>, or <em>waqf</em> passed on to others, not a tax-deductible contribution, and confers no spiritual reward.</li>
        <li><strong>Payment and price:</strong> Google Play processes all payments with the payment method of your Google account, under its own terms. The App may show a built-in price until Google Play's price has loaded; the price that Google Play shows when you confirm is the one you pay. Prices may include taxes and may change, which never affects a completed purchase.</li>
        <li><strong>Pending payments:</strong> some payment methods, such as bank transfer or paying at a shop, confirm later. Plus unlocks once Google Play confirms the payment. If it is never completed, you are not charged and Plus stays locked.</li>
        <li><strong>Pay once, keep it:</strong> a confirmed purchase gives you a lifetime licence to the Plus features. It belongs to the Google account that bought it, can be restored on any Android device with that account, and can't be transferred, resold, or exchanged for cash. Plus works offline; the App only checks ownership with Google Play from time to time, and a network or Google Play error never removes it. "Lifetime" means the lifetime of the App, not a promise that the App or a feature is maintained forever.</li>
        <li><strong>Refunds:</strong> Google Play handles refunds under its policy. Within 48 hours you can usually ask Google directly (<a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">https://support.google.com/googleplay/answer/2479637</a>). After that, contact us; we review requests fairly and in good faith, and refund where consumer-protection law requires it. Nothing here limits your rights under mandatory consumer law.</li>
        <li><strong>If Plus is refunded or no longer owned:</strong> its features are locked again, but only after repeated confirmations from Google Play. Your records and choices are not deleted, and they work again if Plus is restored.</li>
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
      <p>To the maximum extent permitted by law, the App and Adhan Alarm Plus are provided <strong>"as is" and "as available"</strong>. While we work carefully to keep it accurate and reliable, we do not guarantee that:</p>
      <ul>
        <li>the prayer times, Hijri dates, Duha/Qiyam/forbidden windows, Eid windows, eclipse times, place names or nearby mosques shown are always exact;</li>
        <li>the home-screen widget countdown or scheduled Adhan/reminder notifications or alarms will update or fire on time on every device or Android version;</li>
        <li>the App or third-party APIs will be uninterrupted or error-free.</li>
      </ul>
      <p>Haid/excused pause mode affects local tracking streaks and, if you choose a mute or silent setting, suppresses Adhan alarm sound while paused; it is your responsibility to choose the alert behavior that suits your circumstances. Your prayer tracker history, fasting log, excused pause records, preferences, and widget snapshot are stored on your device, so clearing app storage or uninstalling the App will erase them, unless a backup of your phone, or a backup file you saved with Plus, still has a copy. We have no copy and can't bring them back. Keeping a backup file, and keeping it private, is up to you.</p>
      <p>This does not affect any statutory warranty or consumer right that cannot be excluded under the law that applies to you.</p>
    </section>

    <section aria-labelledby="terms-liability">
      <h2 id="terms-liability">9. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, TARRA Soft will not be liable for indirect, incidental, special, or consequential damages arising from your use of, or inability to use, the App (including missed prayers, delayed alarms, inaccurate eclipse/Eid estimates, or loss of local tracker history, fasting log, excused pause records, preferences, or widget data). Our total liability for any claim relating to the App is limited to the amount you paid for Adhan Alarm Plus, or USD 10, whichever is higher.</p>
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
