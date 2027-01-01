<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = `${String(runtimeConfig.public.siteUrl).replace(/\/+$/, "")}/terms/quran-recite`;
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Qur'an Recite Terms of Use | TARRA Soft";
const description = "Read the terms for Qur'an Recite, including its free features, optional one-time Plus purchase, content sources, third-party services and acceptable use.";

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
    eyebrow="TARRA SOFT / QUR'AN RECITE / TERMS"
    description="These terms explain the conditions for using Qur'an Recite for personal reading, listening and learning, including the optional one-time Qur'an Recite Plus purchase."
    last-updated="January 1, 2027"
    last-updated-date="2027-01-01"
    app-name="Qur'an Recite"
    application-id="com.tarra.alquran"
  >
    <p class="legal-bismillah">Assalamu'alaikum, and thank you for using Qur'an Recite.</p>
    <p>These Terms of Use ("<strong>Terms</strong>") apply to Qur'an Recite (the "<strong>App</strong>"), published by <strong>TARRA Soft</strong>, Jl. Cakalang 253A, Malang, East Java, Indonesia ("<strong>we</strong>", "<strong>us</strong>"). By installing or using the App you agree to these Terms. If you do not agree, please don't use the App.</p>

    <section aria-labelledby="terms-free">
      <h2 id="terms-free">1. Free to Use</h2>
      <p>Reading and listening to the Qur'an in the App is free: the whole text, every translation and every reciter. The App has no account and shows no ads. You may use it for your own personal, non-commercial reading, listening and learning.</p>
    </section>

    <section aria-labelledby="terms-plus">
      <h2 id="terms-plus">2. Qur'an Recite Plus</h2>
      <p>Plus is an optional <strong>one-time purchase</strong> that adds extra features around reading, such as more themes and Arabic fonts, a custom daily goal, Reading Insights, more reminders, longer notes, and backup and restore. The Plus page in the App lists what it includes.</p>
      <ul>
        <li><strong>Three tiers, the same features.</strong> Khair, Barakah and Ihsan differ only in price, so you can choose how much to support the App. Buying one is enough.</li>
        <li><strong>Pay once.</strong> There is no subscription and no repeated charge. Plus doesn't expire. It covers this App for as long as the App is offered; it isn't a promise that every feature will be kept or updated forever.</li>
        <li><strong>Not a donation.</strong> You are buying software features. It isn't sadaqah, zakat or a charitable gift.</li>
        <li><strong>Price and payment.</strong> Google Play shows the final price in your currency before you pay, and handles the payment, taxes and receipt under its own terms. Until the App reaches Google Play, the Plus page shows our standard price in rupiah or US dollars, which may differ from the final price. A later price change doesn't affect a purchase you have made.</li>
        <li><strong>Pending payments.</strong> Some payment methods, such as a bank transfer or paying at a shop, take time to confirm. Plus unlocks once Google Play confirms the payment.</li>
        <li><strong>Your Google account.</strong> Plus belongs to the Google account that bought it. On another Android phone with that account, tap <strong>Restore purchase</strong> on the Plus page. It can't be moved to another account or resold.</li>
        <li><strong>Offline.</strong> Once unlocked, Plus works without internet. The App checks with Google Play from time to time, and a lost connection never removes Plus.</li>
        <li><strong>Refunds.</strong> Google Play accepts many refund requests within 48 hours of a purchase (<a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">how to ask</a>). After that, write to us (see Contact) and we will consider it in good faith.</li>
        <li><strong>If a purchase is refunded or cancelled,</strong> the Plus features lock again. Nothing you saved is deleted: your progress, verses and notes stay, extra reminders are paused, and the App returns to a free theme and font.</li>
        <li><strong>If you are under age</strong> where you live, please ask a parent or guardian before buying.</li>
      </ul>
      <p>These Terms don't take away rights you have under consumer protection laws.</p>
    </section>

    <section aria-labelledby="terms-content">
      <h2 id="terms-content">3. The Qur'an Text, Translations and Recitations</h2>
      <ul>
        <li>The Arabic text of the Qur'an is shown as provided by its sources and is never altered by us.</li>
        <li>The 56 translations and the transliteration are the work of their respective translators. Seventeen of them come from <a href="https://quranenc.com" target="_blank" rel="noopener noreferrer">QuranEnc.com</a>, the Encyclopedia of the Noble Quran, and appear as published there; <strong>Translation credits</strong> in Settings names the translator and version of each. Several of the others are also in the collection of the <a href="https://tanzil.net/trans/" target="_blank" rel="noopener noreferrer">Tanzil Project</a>. Where our copy of one of these others had copying mistakes, such as misread or missing words, we corrected them from a published copy of the same translation. The translators' notes to a verse are shown in the player's details. They are the translators' own words: we have not checked the hadiths and rulings in them. A translation conveys the meaning of the Qur'an as its translator understood it; it is not the Qur'an itself. For matters of religious practice, please refer to qualified scholars.</li>
        <li>Recitations are streamed from the Islamic Network audio service and belong to their reciters and publishers. Recitations marked "Available offline for up to 7 days", such as Yasser Al-Dosari's, if the version of the App you use offers any, come from EveryAyah, which is operated by <a href="https://quran.foundation" target="_blank" rel="noopener noreferrer">Quran Foundation</a>. Verses you play or download, and the next verse queued while one plays, are saved on your phone only so you can listen to them in the App, including offline. Those marked with 7 days can't be downloaded ahead and are deleted from your phone after that time, as Quran Foundation's terms require; play them online and they are saved again.</li>
        <li>The fonts in the App belong to their designers and publishers. The extra Arabic fonts in Plus are published under the SIL Open Font License, which allows use in paid software. Every other font is free in the App and isn't part of what Plus sells.</li>
        <li>The hadith of the day, the texts about surahs and verses, the lessons and the explanations of reading signs are provided for learning and reminders. We take care to present them faithfully, but they are not a fatwa or a substitute for a teacher.</li>
      </ul>
      <p>If you find an error in any text, please tell us (see Contact) so we can correct it, insha'Allah.</p>
    </section>

    <section aria-labelledby="terms-acceptable-use">
      <h2 id="terms-acceptable-use">4. Acceptable Use</h2>
      <p>Please don't:</p>
      <ul>
        <li>copy, modify, resell or redistribute the App or its code, design or bundled content as your own product;</li>
        <li>reverse engineer the App, or change it to unlock Plus without paying, except where the law allows it;</li>
        <li>use the App or its audio sources in a way that harms the services it relies on, for example by automated mass downloading outside the App's own download feature;</li>
        <li>copy saved recitation files out of the App to redistribute them.</li>
      </ul>
      <p>Sharing verses, verse cards and the App link with others through the share button is welcome.</p>
    </section>

    <section aria-labelledby="terms-third-parties">
      <h2 id="terms-third-parties">5. Third-Party Services</h2>
      <p>Some features rely on services we don't control: Islamic Network (recitation servers and credits), EveryAyah and Quran Foundation (recitation servers for recitations marked with 7 days, and credits), Google Play (purchases, ratings and app pages), Wikimedia Commons (the credit page of the Asma'ul Husna recordings), QuranEnc.com (translator's notes and translation credits), the Tanzil Project (translation credits), quran.com (sources of the texts about surahs and verses), sunnah.com (hadith references), our website <code>tarra-soft.vercel.app</code> (these Terms and the Privacy Policy) and your phone's share sheet. Your use of them is governed by their own terms.</p>
    </section>

    <section aria-labelledby="terms-availability">
      <h2 id="terms-availability">6. Availability</h2>
      <p>We work to keep the App running well, but we provide it "<strong>as is</strong>" and "<strong>as available</strong>". Recitation streaming and downloading need an internet connection and depend on third-party servers, so they may sometimes be unavailable; verses already saved on your phone still play, those marked with 7 days for that long. Daily notifications and reminders depend on your phone allowing them, and Android may pause them for an App you haven't opened in a few months. We may change, update or stop features of the App at any time. If we ever have to remove an important Plus feature you paid for, we will try to offer something reasonable in its place, or a refund where the law requires it.</p>
    </section>

    <section aria-labelledby="terms-liability">
      <h2 id="terms-liability">7. Limitation of Liability</h2>
      <p>To the fullest extent allowed by law, we are not liable for any indirect or incidental loss arising from your use of the App, including lost data such as reading progress, saved verses or downloaded recitations (which are stored only on your phone, unless you save a backup). Nothing in these Terms limits rights you have under consumer protection laws that cannot be waived.</p>
    </section>

    <section aria-labelledby="terms-privacy">
      <h2 id="terms-privacy">8. Privacy</h2>
      <p>How the App handles information is described in our <NuxtLink to="/privacy/quran-recite">Privacy Policy</NuxtLink>. In short, it collects no personal data.</p>
    </section>

    <section aria-labelledby="terms-changes">
      <h2 id="terms-changes">9. Changes to These Terms</h2>
      <p>We may update these Terms when the App changes. The date above shows the latest version; continuing to use the App after an update means you accept it.</p>
    </section>

    <section aria-labelledby="terms-law">
      <h2 id="terms-law">10. Governing Law</h2>
      <p>These Terms are governed by the laws of the Republic of Indonesia, without affecting consumer protection you have under the law of the country where you live.</p>
    </section>

    <section aria-labelledby="terms-contact">
      <h2 id="terms-contact">11. Contact</h2>
      <p>Questions, corrections, purchases or suggestions: <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></p>
    </section>

    <p class="legal-bismillah">JazakAllahu khairan for reading and listening with us.</p>
  </LegalDocumentShell>
</template>
