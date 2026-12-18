<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = `${String(runtimeConfig.public.siteUrl).replace(/\/+$/, "")}/terms/dhikr-counter`;
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Dhikr Counter Terms of Service | TARRA Soft";
const description = "Read the terms that govern your use of the Dhikr Counter app, widgets, reminders, and optional Dhikr Counter Plus purchase.";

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
    title="Terms of Service"
    eyebrow="TARRA SOFT / DHIKR COUNTER / TERMS"
    description="These Terms explain the conditions for using Dhikr Counter and its optional Plus upgrade. Please read them before using the App or making a purchase."
    last-updated="December 3, 2026"
    last-updated-date="2026-12-03"
    app-name="Dhikr Counter"
    application-id="com.tarra.tasbih"
  >
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>These Terms of Service ("<strong>Terms</strong>") are an agreement between you and <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia. They cover your use of the Dhikr Counter mobile application, its home screen widgets and notifications (together, the "<strong>App</strong>"), and the optional <strong>Dhikr Counter Plus</strong> upgrade ("<strong>Plus</strong>").</p>
    <p>By installing or using the App you agree to these Terms and to our <NuxtLink to="/privacy/dhikr-counter">Privacy Policy</NuxtLink>. If you do not agree, please do not use the App. If you are under the age of legal majority where you live, please use the App, and especially make any purchase, with the involvement of a parent or guardian.</p>
    <p><strong>Applies to:</strong> Dhikr Counter (<code>com.tarra.tasbih</code>) version 1.4.0 and later, including the optional Dhikr Counter Plus in-app purchase.</p>

    <section aria-labelledby="terms-app">
      <h2 id="terms-app">1. The App</h2>
      <p>Dhikr Counter is a digital tasbih that helps you count and keep up your daily dhikr. The core App is <strong>free</strong>, has <strong>no ads</strong>, needs <strong>no account</strong>, and keeps your data on your device.</p>
      <p>The core free features, including counting, built-in and custom dhikr, the auto-counter, the Light and Dark themes, the Friday reminder and one custom reminder, are intended to <strong>stay free</strong>. We may still improve, change or retire individual features over time (see Section 11).</p>
    </section>

    <section aria-labelledby="terms-license">
      <h2 id="terms-license">2. Licence to Use the App</h2>
      <p>We grant you a personal, non-exclusive, non-transferable, revocable licence to install and use the App on devices you own or control, for your own non-commercial use, in line with these Terms and the <a href="https://play.google.com/about/play-terms/" target="_blank" rel="noopener noreferrer">Google Play Terms of Service</a>.</p>
      <p>You agree <strong>not</strong> to:</p>
      <ul>
        <li>copy, modify, resell, rent or redistribute the App, or publish modified versions of it;</li>
        <li>reverse-engineer, decompile or tamper with the App, its purchase verification or its stored data in order to unlock Plus without paying, except where the law expressly allows it;</li>
        <li>use the App in any unlawful way, or in a way that harms the App, other users or us.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-plus">
      <h2 id="terms-plus">3. Dhikr Counter Plus (One-Time In-App Purchase)</h2>

      <h3>3.1 What Plus is</h3>
      <p>Plus is an optional <strong>one-time purchase</strong>. It unlocks additional features: extra themes, Arabic fonts, click sounds and haptic patterns, Android home screen widgets, unlimited custom reminders, Statistics &amp; Streaks, and local Backup &amp; Restore. Feature descriptions inside the App and on its Google Play listing form part of what you buy.</p>

      <h3>3.2 Support tiers</h3>
      <p>Plus is offered in three <strong>support tiers</strong>: <strong>Khair</strong>, <strong>Barakah</strong> and <strong>Ihsan</strong>.</p>
      <ul>
        <li><strong>Every tier unlocks exactly the same Plus features.</strong> The tiers differ only in price, so you can choose how much you wish to support the independent development of the App.</li>
        <li>Buying one tier is enough. Buying a further tier does not unlock anything extra.</li>
      </ul>

      <h3>3.3 Not a donation</h3>
      <p>Plus is a purchase of <strong>software features</strong>. It is <strong>not</strong> a donation, sadaqah, zakat, infaq or waqf, and it is not a charitable contribution for religious or tax purposes. The App's separate <strong>Give Sadaqah</strong> feature is described in Section 6.</p>

      <h3>3.4 Payment and price</h3>
      <ul>
        <li>All payments are processed by <strong>Google Play</strong> using the payment method on your Google account. Google's terms for purchases, taxes, receipts and payment methods apply.</li>
        <li>Prices are shown in your local currency by Google Play and may include applicable taxes. Prices shown inside the App while offline are approximate until Google Play confirms the actual price.</li>
        <li>We may change prices in the future. A price change never affects a purchase you have already completed.</li>
      </ul>

      <h3>3.5 Pending payments</h3>
      <p>Some payment methods, such as bank transfer, virtual account or convenience-store payment, confirm later. While a payment is <strong>pending</strong>, Plus stays locked. It unlocks automatically once Google Play confirms the payment. If the payment is never completed, no charge is made and Plus is not unlocked.</p>

      <h3>3.6 "Pay once, forever": your entitlement</h3>
      <p>When your purchase is confirmed, you receive a <strong>lifetime licence</strong> to use Plus features in the App:</p>
      <ul>
        <li><strong>One-time and permanent:</strong> there is no subscription and no recurring charge. Your Plus licence does not expire for as long as the App remains available to you.</li>
        <li><strong>Linked to your Google account:</strong> Plus belongs to the Google account used to buy it. You can restore it on any of your Android devices signed in to that account with <strong>Restore Purchase</strong>.</li>
        <li><strong>Works offline:</strong> once unlocked, Plus works without an internet connection. The App only checks your ownership with Google Play from time to time (see the <NuxtLink to="/privacy/dhikr-counter">Privacy Policy</NuxtLink>). A temporary network or Google Play error will <strong>never</strong> remove Plus.</li>
        <li><strong>Not transferable:</strong> Plus cannot be transferred to another Google account, resold or exchanged for cash.</li>
      </ul>
      <p>"Lifetime" means the lifetime of the App, not a promise that the App or any particular feature will be maintained or updated forever. If we ever stop offering the App, a copy that is already installed will keep its unlocked Plus features. However, we cannot guarantee that it will keep working with future versions of Android or Google Play.</p>

      <h3>3.7 Refunds</h3>
      <ul>
        <li><strong>Within 48 hours</strong> of purchase, you can usually request a refund directly from Google Play (<em>Play Store → Payments &amp; subscriptions → Budget &amp; history</em>, or <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play refund help</a>).</li>
        <li><strong>After that</strong>, contact us (Section 15). We review refund requests fairly and in good faith, and we will refund wherever required by the consumer-protection law that applies to you.</li>
        <li>Nothing in these Terms limits any refund or other rights you have under mandatory consumer law.</li>
      </ul>

      <h3>3.8 If Plus is refunded, reversed or not owned</h3>
      <p>If a purchase is refunded, charged back or reversed, or Google Play confirms that your account no longer owns Plus, Plus features will be locked again in the App. To avoid locking it by mistake, this happens only after repeated, valid confirmations from Google Play.</p>
      <p><strong>None of your data is ever deleted when this happens.</strong> Your custom dhikr, statistics, reminders and settings stay safely on your device, and they come back to full use if Plus is restored. While Plus is inactive, some data may be shown in a limited way. For example, reminders beyond the free limit are paused rather than deleted.</p>
    </section>

    <section aria-labelledby="terms-data">
      <h2 id="terms-data">4. Your Data and Backups</h2>
      <ul>
        <li><strong>You own your content:</strong> your custom dhikr, notes, reminders and statistics are yours. We do not receive them (see the <NuxtLink to="/privacy/dhikr-counter">Privacy Policy</NuxtLink>).</li>
        <li><strong>Your device is the only copy:</strong> because the App has no cloud account, uninstalling the App, clearing its storage, or losing or resetting your device may permanently delete your data. Plus users can create backups with <strong>Export Backup</strong>. You are responsible for keeping backups you rely on, and for keeping them safe.</li>
        <li><strong>Restoring from backups:</strong> we validate backup files before restoring them. We cannot guarantee that files edited outside the App, or files made by future versions, will restore correctly.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-religious">
      <h2 id="terms-religious">5. Religious Content</h2>
      <ul>
        <li>The App includes dhikr texts in Arabic, transliterations, translations, counts, explanatory notes and audio examples. We have compiled them carefully and in good faith from commonly used authentic sources.</li>
        <li>They are offered as a <strong>convenience for remembrance</strong>. They are not a fatwa, religious ruling or scholarly reference. Transliterations only approximate Arabic pronunciation.</li>
        <li>For questions of fiqh, wording or pronunciation, please refer to the Qur'an, authentic Sunnah and qualified scholars. If you find a mistake, please tell us (Section 15) so we can correct it, in shā' Allāh.</li>
        <li>Audio examples are streamed from third-party Islamic audio libraries and remain the property of their respective owners.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-third-party">
      <h2 id="terms-third-party">6. Give Sadaqah and Other Third-Party Services</h2>
      <ul>
        <li><strong>Give Sadaqah</strong> opens a charity website operated by our <strong>third-party charity partner</strong> (<code>dhikrcounter.charity.shokran.io</code>) inside the App.
          <ul>
            <li>Donations are made <strong>to and through that partner</strong> under its own terms and privacy policy. We do not receive, hold or process donation payments.</li>
            <li>We are not responsible for the partner's campaigns, how it distributes funds, its receipts, or its refunds. Please direct donation questions to the partner.</li>
            <li>Giving Sadaqah never unlocks Plus, and Plus is never a donation.</li>
          </ul>
        </li>
        <li><strong>Google Play</strong> provides purchases, restores, reviews and store pages under Google's terms.</li>
        <li><strong>Sharing and backups:</strong> content you choose to share or export goes to apps or services you select, under their terms.</li>
      </ul>
      <p>We do not control and are not responsible for third-party websites, services or content. Links to them are provided for your convenience.</p>
    </section>

    <section aria-labelledby="terms-device">
      <h2 id="terms-device">7. Reminders, Widgets and Device Behaviour</h2>
      <ul>
        <li>Reminders are <strong>local notifications</strong> scheduled by Android. They use inexact, battery-friendly alarms, so a reminder may arrive a few minutes early or late.</li>
        <li>Reminders and widgets may be delayed or blocked by things outside our control. These include notification permission being turned off, battery-saving or "app-killing" settings, Do Not Disturb, time-zone changes, or device and launcher restrictions.</li>
        <li>Please do not rely on the App as your <strong>only</strong> reminder for time-critical obligations such as prayer times.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-ip">
      <h2 id="terms-ip">8. Intellectual Property</h2>
      <p>The App, including its design, code, artwork, the Dhikr Counter and Dhikr Counter Plus names and logos, and our compilation of content, belongs to TARRA Soft or its licensors and is protected by law. Arabic fonts, sounds, audio and other third-party materials are used under their respective licences and remain the property of their owners.</p>
      <p>The words of the Qur'an and the adhkar of the Sunnah belong to no one. Our rights cover only our own presentation and compilation.</p>
    </section>

    <section aria-labelledby="terms-feedback">
      <h2 id="terms-feedback">9. Feedback</h2>
      <p>If you send us suggestions or feedback, you allow us to use them to improve the App without any obligation to you. We are grateful for every du'a and every suggestion.</p>
    </section>

    <section aria-labelledby="terms-disclaimers">
      <h2 id="terms-disclaimers">10. Disclaimers</h2>
      <p>To the maximum extent permitted by law, the App and Plus are provided <strong>"as is" and "as available"</strong>. We work hard to keep the App reliable, accurate and safe, but we do not guarantee that:</p>
      <ul>
        <li>it will be uninterrupted or error-free;</li>
        <li>it will run on every device or Android version;</li>
        <li>counts, statistics or reminders will always be exact.</li>
      </ul>
      <p>This does not affect any warranty or guarantee that cannot be excluded under the law that applies to you.</p>
    </section>

    <section aria-labelledby="terms-changes">
      <h2 id="terms-changes">11. Changes to the App and Support</h2>
      <p>We may update, improve, change or remove features of the App, including Plus features, for example:</p>
      <ul>
        <li>to comply with law or Google Play policies;</li>
        <li>for security;</li>
        <li>when a third-party service or Android capability changes or ends.</li>
      </ul>
      <p>If we ever must materially reduce a Plus feature you paid for, we will try to provide a reasonable replacement or explain your options, including a refund where the law requires.</p>
      <p>We provide support by email on a best-effort basis.</p>
    </section>

    <section aria-labelledby="terms-liability">
      <h2 id="terms-liability">12. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law:</p>
      <ul>
        <li><strong>No indirect or consequential losses:</strong> TARRA Soft will not be liable for indirect, incidental, special or consequential damages. This includes loss of data, missed reminders or loss of profits arising from your use of, or inability to use, the App.</li>
        <li><strong>Liability cap:</strong> our total liability for any claim relating to the App is limited to the amount you paid us for Plus in the 12 months before the claim. If you have not bought Plus, the limit is USD 10.</li>
      </ul>
      <p>Nothing in these Terms limits liability that cannot be limited by law, such as liability for fraud, or for death or personal injury caused by negligence.</p>
    </section>

    <section aria-labelledby="terms-ending">
      <h2 id="terms-ending">13. Ending These Terms</h2>
      <p>You may stop using the App at any time by uninstalling it.</p>
      <p>We may suspend or end your licence if you seriously breach these Terms, for example by unlocking Plus fraudulently. Sections 3.3, 3.7, 4, 5, 8 and 10–14 survive the end of these Terms.</p>
    </section>

    <section aria-labelledby="terms-law">
      <h2 id="terms-law">14. Governing Law and Disputes</h2>
      <ul>
        <li><strong>Governing law:</strong> these Terms are governed by the laws of the <strong>Republic of Indonesia</strong>, without affecting any mandatory consumer-protection rights you have under the law of the country where you live.</li>
        <li><strong>Resolving disputes:</strong> we would always prefer to resolve any concern amicably (<em>musyawarah</em>), so please contact us first. If a dispute cannot be resolved that way within 30 days, it may be brought before the competent court in <strong>Malang, Indonesia</strong>, unless your local consumer law gives you the right to bring proceedings in your own courts.</li>
        <li><strong>Changes to these Terms:</strong> we may update these Terms as the App evolves, and will change the "Last updated" date above. For material changes, we will show a notice in the App or on its Google Play listing before they take effect. If you keep using the App after changes take effect, you accept the updated Terms.</li>
        <li><strong>Severability and entire agreement:</strong> if any part of these Terms is found unenforceable, the rest remains in effect. These Terms, the Privacy Policy and the Google Play Terms of Service together form the entire agreement about the App.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-contact">
      <h2 id="terms-contact">15. Contact</h2>
      <p>For questions about these Terms, purchases, refunds or religious content corrections, please contact:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></li>
        <li><strong>Post:</strong> TARRA Soft, Jl. Cakalang 253A, Malang, East Java, Indonesia</li>
      </ul>
      <p>For details about information handled by the App, see the <NuxtLink to="/privacy/dhikr-counter">Dhikr Counter Privacy Policy</NuxtLink>.</p>
    </section>

    <p class="legal-bismillah">May Allah accept your dhikr and fill your days with barakah. Āmīn.</p>
  </LegalDocumentShell>
</template>
