<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = `${String(runtimeConfig.public.siteUrl).replace(/\/+$/, "")}/terms/quran-recite`;
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Qur'an Recite Terms of Use | TARRA Soft";
const description = "Read the terms for using Qur'an Recite, including its Qur'an text and translations, recitations, saved audio, third-party services and acceptable use.";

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
    description="These terms explain the conditions for using Qur'an Recite for personal reading, listening and learning. Please read them before using the App."
    last-updated="December 18, 2026"
    last-updated-date="2026-12-18"
    app-name="Qur'an Recite"
    application-id="com.tarra.alquran"
  >
    <p class="legal-bismillah">Assalamu'alaikum, and thank you for using Qur'an Recite.</p>
    <p>These Terms of Use ("<strong>Terms</strong>") apply to Qur'an Recite (the "<strong>App</strong>"), published by <strong>TARRA Soft</strong>, Jl. Cakalang 253A, Malang, East Java, Indonesia ("<strong>we</strong>", "<strong>us</strong>"). By installing or using the App you agree to these Terms. If you do not agree, please don't use the App.</p>
    <p><strong>Applies to:</strong> Qur'an Recite for Android (package <code>com.tarra.alquran</code>).</p>

    <section aria-labelledby="terms-free">
      <h2 id="terms-free">1. Free to Use</h2>
      <p>The App is free, has no account and shows no ads. You may use it for your own personal, non-commercial reading, listening and learning.</p>
    </section>

    <section aria-labelledby="terms-content">
      <h2 id="terms-content">2. The Qur'an Text, Translations and Recitations</h2>
      <ul>
        <li>The Arabic text of the Qur'an is shown as provided by its sources and is never altered by us.</li>
        <li>The 45 translations and the transliteration are the work of their respective translators. A translation conveys the meaning of the Qur'an as its translator understood it; it is not the Qur'an itself. For matters of religious practice, please refer to qualified scholars.</li>
        <li>Recitations are streamed from the Islamic Network audio service and belong to their reciters and publishers. Verses you play or download, and the next verse queued while one plays, are saved on your phone only so you can listen to them in the App, including offline.</li>
        <li>The hadith of the day, the lessons and the explanations of reading signs are provided for learning and reminders. We take care to present them faithfully, but they are not a fatwa or a substitute for a teacher.</li>
      </ul>
      <p>If you find an error in any text, please tell us (see Section 10) so we can correct it, insha'Allah.</p>
    </section>

    <section aria-labelledby="terms-acceptable-use">
      <h2 id="terms-acceptable-use">3. Acceptable Use</h2>
      <p>Please don't:</p>
      <ul>
        <li>copy, modify, resell or redistribute the App or its code, design or bundled content as your own product;</li>
        <li>reverse engineer the App except where the law allows it;</li>
        <li>use the App or its audio sources in a way that harms the services it relies on, for example by automated mass downloading outside the App's own download feature;</li>
        <li>copy saved recitation files out of the App to redistribute them.</li>
      </ul>
      <p>Sharing verses and the App link with others through the share button is welcome.</p>
    </section>

    <section aria-labelledby="terms-third-parties">
      <h2 id="terms-third-parties">4. Third-Party Services</h2>
      <p>Some features rely on services we don't control: the recitation servers and GitHub (the harakat examples), Wikimedia Commons (the Asma'ul Husna recordings), Google Play (ratings and app pages), Wikipedia (links in the lessons), sunnah.com (hadith references), TermsFeed (the privacy policy) and your phone's share sheet. Your use of them is governed by their own terms.</p>
    </section>

    <section aria-labelledby="terms-availability">
      <h2 id="terms-availability">5. Availability</h2>
      <p>We work to keep the App running well, but we provide it "<strong>as is</strong>" and "<strong>as available</strong>". Recitation streaming and downloading need an internet connection and depend on third-party servers, so they may sometimes be unavailable; verses already saved on your phone still play. Daily notifications depend on your phone allowing them, and Android may pause them for an app you haven't opened in a few months. We may change, update or stop features of the App at any time.</p>
    </section>

    <section aria-labelledby="terms-liability">
      <h2 id="terms-liability">6. Limitation of Liability</h2>
      <p>To the fullest extent allowed by law, we are not liable for any indirect or incidental loss arising from your use of the App, including lost data such as reading progress, saved verses or downloaded recitations (which are stored only on your phone). Nothing in these Terms limits rights you have under consumer protection laws that cannot be waived.</p>
    </section>

    <section aria-labelledby="terms-privacy">
      <h2 id="terms-privacy">7. Privacy</h2>
      <p>How the App handles information is described in our <NuxtLink to="/privacy/quran-recite">Privacy Policy</NuxtLink>. In short, the App collects no personal data.</p>
    </section>

    <section aria-labelledby="terms-changes">
      <h2 id="terms-changes">8. Changes to These Terms</h2>
      <p>We may update these Terms when the App changes. The date above shows the latest version; continuing to use the App after an update means you accept it.</p>
    </section>

    <section aria-labelledby="terms-law">
      <h2 id="terms-law">9. Governing Law</h2>
      <p>These Terms are governed by the laws of the Republic of Indonesia.</p>
    </section>

    <section aria-labelledby="terms-contact">
      <h2 id="terms-contact">10. Contact</h2>
      <p>Questions, corrections or suggestions: <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></p>
      <p>For details about information handled by the App, see the <NuxtLink to="/privacy/quran-recite">Qur'an Recite Privacy Policy</NuxtLink>.</p>
    </section>

    <p class="legal-bismillah">JazakAllahu khairan for reading and listening with us.</p>
  </LegalDocumentShell>
</template>
