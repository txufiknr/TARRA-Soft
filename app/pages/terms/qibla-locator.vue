<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = String(runtimeConfig.public.siteUrl).replace(/\/+$/, "") + "/terms/qibla-locator";
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Qibla Locator Terms of Use | TARRA Soft";
const description = "Read the terms for Qibla Locator, including Qibla accuracy limits, Camera Mode, Qibla Locator Plus purchases, refunds and acceptable use.";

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
    eyebrow="TARRA SOFT / QIBLA LOCATOR / TERMS"
    description="These Terms govern your use of Qibla Locator, including its free Qibla tools, optional Camera Mode and one-time Qibla Locator Plus upgrade."
    last-updated="December 29, 2026"
    last-updated-date="2026-12-29"
    app-name="Qibla Locator"
    application-id="com.tarra.qibla"
  >
    <p><strong>Applies to:</strong> Qibla Locator (<code>com.tarra.qibla</code>) for Android, version 1.2.0 and later, including the optional <strong>Qibla Locator Plus</strong> upgrade and <strong>Camera Mode</strong>.</p>
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>These Terms of Use ("<strong>Terms</strong>") are an agreement between you and <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia. They cover your use of the Qibla Locator mobile application (the "<strong>App</strong>").</p>
    <p>By installing or using the App you agree to these Terms. Our <NuxtLink to="/privacy/qibla-locator">Privacy Policy</NuxtLink> explains how the App handles information. If you do not agree, please do not use the App. If you are under the age of legal majority where you live, please use the App, and especially make any purchase, with the involvement of a parent or guardian.</p>

    <section aria-labelledby="terms-app">
      <h2 id="terms-app">1. The App</h2>
      <p>Qibla Locator shows the direction and distance from where you are to the Kaaba in Makkah, and helps you find a mosque nearby. Core Qibla features are <strong>free forever</strong>, with <strong>no ads</strong> and <strong>no account</strong> required. An optional one-time upgrade (<strong>Qibla Locator Plus</strong>) is available through Google Play to support independent development and unlock extra features: <strong>Camera Mode</strong> (live camera preview with the Qibla floor line), four extra compass styles (<strong>Mihrab</strong>, <strong>Minimal</strong>, <strong>Astrolabe</strong> and <strong>Crescent</strong>), three extra screen themes (<strong>Midnight OLED</strong>, <strong>Madinah Emerald</strong> and <strong>Desert Dusk</strong>), the <strong>Magnetic Interference Radar</strong>, the <strong>Live Sun &amp; Shadow Compass</strong>, and <strong>Guided Proximity Haptics</strong>.</p>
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
      <h2 id="terms-accuracy">3. Accuracy of the Qibla Direction</h2>
      <p><strong>Please read this section carefully.</strong> The App calculates where the shortest route over the globe from your location to the Kaaba begins, and compares it with your phone's compass. The result is only as good as the location and the compass of your phone. It can be wrong when:</p>
      <ul>
        <li><strong>Something magnetic is near:</strong> phone cases with magnets, metal furniture, reinforced concrete, vehicles, speakers and other electronics can turn a compass by many degrees.</li>
        <li><strong>The compass is not calibrated:</strong> moving the phone in a figure of eight a few times usually helps.</li>
        <li><strong>The magnetic field is unusual where you are:</strong> a compass points to magnetic north, while the calculation uses true north. The App corrects the difference (magnetic declination) with a worldwide model, which can't know local deviations, for example from iron in the ground, and is unreliable near the magnetic poles.</li>
        <li><strong>Your location is approximate or out of date.</strong></li>
        <li><strong>Your phone has no compass sensor:</strong> the App then shows a static dial with north at the top rather than a live turning arrow.</li>
      </ul>
      <p>The App warns you when it notices a disturbed or badly calibrated compass or a rough position. It can't notice every problem, so <strong>no warning does not mean that the direction is right</strong>. The Magnetic Interference Radar and compass-quality warnings are helpful aids; a clean reading does not guarantee that the direction is unaffected.</p>
      <p>The App is an <strong>aid</strong>. It is not a <em>fatwa</em>, a religious ruling or a certified measuring instrument. Whenever you can, compare the direction with a mosque nearby, a reliable map or the position of the sun, and ask a qualified scholar about questions of fiqh.</p>
      <p>Do <strong>not</strong> use the App for navigation, surveying or anything where safety depends on the direction. Please do not look at the App while driving. When using <strong>Camera Mode</strong>, it relies on the same compass and location sensors as the dial — always watch where you are walking and check your surroundings. The daily sun check and <strong>Live Sun &amp; Shadow Compass</strong> rely on an accurate device clock and time zone; <strong>never look directly at the sun</strong> (align using a shadow instead).</p>
    </section>

    <section aria-labelledby="terms-third-party">
      <h2 id="terms-third-party">4. Third-Party Services</h2>
      <ul>
        <li><strong>Find Nearest Mosque</strong> opens Google Maps. We do not check the places it shows. Whether a mosque exists, is open or is where the map says is outside our control.</li>
        <li><strong>Location and place names</strong> come from your device and its location services, usually Google's.</li>
        <li><strong>Google Play</strong> provides the App, its updates, reviews, and Qibla Locator Plus purchases and restores under Google's terms.</li>
        <li><strong>Dhikr Counter</strong> is a separate app with its own terms.</li>
      </ul>
      <p>We do not control and are not responsible for third-party websites, services or content. You need a device and an internet connection of your own, and your provider may charge you for data.</p>
    </section>

    <section aria-labelledby="terms-plus">
      <h2 id="terms-plus">5. Qibla Locator Plus</h2>
      <p>You may optionally upgrade to <strong>Qibla Locator Plus</strong> through Google Play Billing as a <strong>one-time software purchase</strong> (no subscription).</p>
      <ul>
        <li><strong>Voluntary and core stays free:</strong> Upgrading is completely optional. All core Qibla accuracy, compass quality and interference warnings, offline city selection, daily sun checks, mosque finder, two free compass styles (<strong>Precision</strong> and <strong>Classic Rose</strong>), the dynamic <strong>Day Phase</strong> backdrop, and Settings preferences (km/mi distance unit and Qibla alignment vibration) stay free forever without it.</li>
        <li><strong>What Plus unlocks:</strong> Camera Mode (live camera preview with the Qibla floor line), four extra compass styles (<strong>Mihrab</strong>, <strong>Minimal</strong>, <strong>Astrolabe</strong>, <strong>Crescent</strong>), three extra screen themes (<strong>Midnight OLED</strong>, <strong>Madinah Emerald</strong>, <strong>Desert Dusk</strong>), the <strong>Magnetic Interference Radar</strong>, the <strong>Live Sun &amp; Shadow Compass</strong>, and <strong>Guided Proximity Haptics</strong>. Feature descriptions inside the App and on its Google Play listing form part of what you buy.</li>
        <li><strong>Equal-feature support tiers:</strong> Qibla Locator Plus offers three flexible support tiers (<strong>Khair</strong>, <strong>Barakah</strong> and <strong>Ihsan</strong>). Every tier unlocks the exact same Qibla Locator Plus features on your Google account; the tiers differ only in price, so you can choose how much to support independent, ad-free development. Buying one tier is enough; buying a further tier does not unlock anything extra.</li>
        <li><strong>Commercial software purchase, not charity:</strong> Purchasing Qibla Locator Plus is a commercial purchase of software features supporting the developer. It is <strong>not</strong> <em>zakat</em>, <em>sadaqah</em> to a charity, <em>infaq</em> or <em>waqf</em> that we pass on to others, is not a tax-deductible charitable contribution, and confers no spiritual reward.</li>
        <li><strong>Payment and price:</strong> All payments are processed by <strong>Google Play</strong> using the payment method on your Google account. Google's terms for purchases, taxes, receipts and payment methods apply. The App shows an instant built-in price (USD, or IDR for phones in Indonesia) while it loads Google Play's localized price; the Google Play price shown at confirmation is the price charged. Prices may include applicable taxes and may change in the future. A price change never affects a purchase you have already completed.</li>
        <li><strong>Pending payments:</strong> Some payment methods, such as bank transfer, virtual account or convenience-store vouchers, confirm later. While a payment is pending, Plus stays locked. It unlocks automatically once Google Play confirms the payment. If the payment is never completed, no charge is made and Plus is not unlocked.</li>
        <li><strong>Pay once, forever (your entitlement):</strong> When your purchase is confirmed, you receive a lifetime licence to use Plus features in the App. There is no subscription or recurring charge. Plus is linked to the Google account used to buy it and can be restored on any Android device signed in to that account with <strong>Restore purchase</strong>. Once unlocked, Plus works offline; the App only re-checks ownership with Google Play from time to time (see the Privacy Policy). A temporary network or Google Play error will never remove Plus. Plus is not transferable to another Google account, resold or exchanged for cash. "Lifetime" means the lifetime of the App, not a promise that the App or any particular feature will be maintained or updated forever.</li>
        <li><strong>Payments, restoration and refunds:</strong> Payments, receipts, purchase restoration (<strong>Restore purchase</strong>) and refunds are processed entirely by Google Play under the <a href="https://play.google.com/about/play-terms/" target="_blank" rel="noopener noreferrer">Google Play Terms of Service</a> and Google Play's refund policy. Within 48 hours of purchase, you can usually request a refund directly from Google Play (<em>Play Store → Payments &amp; subscriptions → Budget &amp; history</em>, or <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play refund help</a>). After that, contact us; we review refund requests fairly and in good faith, and will refund where required by consumer-protection law. Nothing in these Terms limits any refund or other rights you have under mandatory consumer law. TARRA Soft never receives your payment details.</li>
        <li><strong>If Plus is refunded or no longer owned:</strong> If a purchase is refunded, charged back or reversed, or Google Play confirms that your account no longer owns Plus, Plus features are locked again in the App. To avoid locking it by mistake, this happens only after repeated valid confirmations from Google Play. None of your preferences, compass style or theme choices are deleted, and they work again if Plus is restored.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-ip">
      <h2 id="terms-ip">6. Intellectual Property</h2>
      <p>The App, including its design, code and name, belongs to TARRA Soft or its licensors and is protected by law. Icons, pictures, fonts, map content and other third-party materials remain the property of their owners and are used under their respective licences.</p>
    </section>

    <section aria-labelledby="terms-feedback">
      <h2 id="terms-feedback">7. Feedback</h2>
      <p>If you send us suggestions or feedback, you allow us to use them to improve the App without any obligation to you.</p>
    </section>

    <section aria-labelledby="terms-disclaimers">
      <h2 id="terms-disclaimers">8. Disclaimers</h2>
      <p>To the maximum extent permitted by law, the App and Qibla Locator Plus are provided <strong>"as is" and "as available"</strong>. We work hard to keep it accurate and reliable, but we do not guarantee that:</p>
      <ul>
        <li>the direction, distance, place names or mosques shown are correct;</li>
        <li>it will be uninterrupted or error-free;</li>
        <li>it will run on every device or Android version.</li>
      </ul>
      <p>This does not affect any warranty or guarantee that cannot be excluded under the law that applies to you.</p>
    </section>

    <section aria-labelledby="terms-liability">
      <h2 id="terms-liability">9. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, TARRA Soft will not be liable for indirect, incidental, special or consequential damages arising from your use of, or inability to use, the App. Our total liability for any claim relating to the App is limited to the amount you paid for Qibla Locator Plus, or USD 10, whichever is higher.</p>
      <p>Nothing in these Terms limits liability that cannot be limited by law, such as liability for fraud, or for death or personal injury caused by negligence.</p>
    </section>

    <section aria-labelledby="terms-ending">
      <h2 id="terms-ending">10. Changes and Ending These Terms</h2>
      <ul>
        <li>We may update, change or stop offering the App or any of its features. If we ever must materially reduce a Plus feature you paid for, we will try to provide a reasonable replacement or explain your options, including a refund where the law requires.</li>
        <li>We may update these Terms, and will change the "Last updated" date above. For material changes, we will show a notice in the App or on its Google Play listing before they take effect. If you keep using the App after that, you accept the updated Terms.</li>
        <li>You may stop using the App at any time by uninstalling it. We may end your licence if you seriously breach these Terms. Sections 3, 5, 6, 8, 9 and 11 continue to apply afterwards.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-law">
      <h2 id="terms-law">11. Governing Law and Disputes</h2>
      <ul>
        <li><strong>Governing law:</strong> these Terms are governed by the laws of the <strong>Republic of Indonesia</strong>, without affecting any mandatory consumer-protection rights you have under the law of the country where you live.</li>
        <li><strong>Resolving disputes:</strong> we would always prefer to resolve any concern amicably (<em>musyawarah</em>), so please contact us first. If a dispute cannot be resolved that way within 30 days, it may be brought before the competent court in <strong>Malang, Indonesia</strong>, unless your local consumer law gives you the right to bring proceedings in your own courts.</li>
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
