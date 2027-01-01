<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = String(runtimeConfig.public.siteUrl).replace(/\/+$/, "") + "/terms/zakat-calculator";
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Zakat Calculator Terms of Use | TARRA Soft";
const description = "Read the terms for Zakat Calculator, including how zakat is estimated, what you should check yourself, your data and backups, and donations.";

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
    eyebrow="TARRA SOFT / ZAKAT CALCULATOR / TERMS"
    description="These Terms govern your use of Zakat Calculator, a free app that helps you estimate your zakat and keep a record of it on your device."
    last-updated="January 1, 2027"
    last-updated-date="2027-01-01"
    app-name="Zakat Calculator"
    application-id="com.tarra.zakat"
  >
    <p><strong>Applies to:</strong> Zakat Calculator (<code>com.tarra.zakat</code>) for Android, version 1.2.0 and later.</p>
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>These Terms of Use ("<strong>Terms</strong>") are an agreement between you and <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia. They cover your use of the Zakat Calculator mobile application and its notifications (together, the "<strong>App</strong>").</p>
    <p>By using the App you agree to these Terms. If you do not agree, please do not use the App. Our <NuxtLink to="/privacy/zakat-calculator">Privacy Policy</NuxtLink> explains how your information is handled. If you are under the age of legal majority where you live, please use the App with the involvement of a parent or guardian.</p>

    <section aria-labelledby="terms-summary">
      <h2 id="terms-summary">1. The Most Important Points</h2>
      <ul>
        <li>The App <strong>helps you estimate</strong> your zakat. It is not a fatwa, and not financial, tax or legal advice.</li>
        <li>The result is only as good as the numbers you enter, including the price of gold and silver.</li>
        <li>Scholars differ on some rules. For your own situation, please ask a qualified scholar or your local zakat institution.</li>
        <li>The App <strong>never pays zakat for you</strong>. <em>Record a payment</em> only makes a note on your device.</li>
        <li>Your data, photos included, is on your device only. If you lose it, we cannot bring it back. Please save a backup file from time to time.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-app">
      <h2 id="terms-app">2. The App</h2>
      <p>Zakat Calculator helps you calculate zakat, keep a list of your assets, your payments with photos of their receipts, and the zakat of each year, be reminded of your yearly date, and learn how zakat is calculated. It is <strong>free</strong>, has <strong>no ads</strong>, needs <strong>no account</strong> and sells nothing.</p>
    </section>

    <section aria-labelledby="terms-licence">
      <h2 id="terms-licence">3. Licence to Use the App</h2>
      <p>We grant you a personal, non-exclusive, non-transferable, revocable licence to install and use the App on devices you own or control, for your own non-commercial use, in line with these Terms and the <a href="https://play.google.com/about/play-terms/" target="_blank" rel="noopener noreferrer">Google Play Terms of Service</a>.</p>
      <p>You agree <strong>not</strong> to:</p>
      <ul>
        <li>copy, modify, resell, rent or redistribute the App, or publish modified versions of it;</li>
        <li>reverse-engineer or decompile the App, except where the law expressly allows it;</li>
        <li>use the App in an unlawful way, or in a way that harms the App, other people or us.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-calculations">
      <h2 id="terms-calculations">4. Calculations</h2>
      <h3>4.1 How the App calculates</h3>
      <p>The App uses commonly taught rules:</p>
      <ul>
        <li>gold, silver, savings, shares and stock in trade are <strong>added up</strong>, and zakat is due on all of them once together they reach the nisab (the minimum amount);</li>
        <li>the nisab is 85 grams of pure gold or 595 grams of pure silver, and for money the price of 85 grams of gold. Income is compared with it separately;</li>
        <li>zakat of earlier years that you confirmed in the App and have not paid yet is <strong>taken off</strong> your wealth before the zakat of this year is worked out;</li>
        <li>the rate is 2.5% for a Hijri year, or 2.577% if you choose a Gregorian year;</li>
        <li>harvests from 653 kg with the husk or 524 kg without it: 10%, 7.5% or 5%, depending on the water. Treasure (rikaz): 20%;</li>
        <li>zakat fitrah: 2.7 kg or 3.5 litres of rice for each person;</li>
        <li>tables for sheep, cows and camels.</li>
      </ul>
      <p>Where scholars differ, <em>Settings</em> lets you choose the measure of gold and silver (such as 87.48 and 612.36 grams), gold or the lower of gold and silver as the nisab of money, whether jewelry you wear counts, and whether unpaid zakat of earlier years is taken off or each year counts in full. The lessons name the other views we know of and their sources.</p>
      <p>Schools of law, scholars and national zakat institutions may use other thresholds, rates, units, or rules on debts, jewelry, income and livestock. The App does not know which of them applies to you.</p>
      <h3>4.2 What you should check</h3>
      <ul>
        <li><strong>Prices:</strong> you enter the price of gold and silver yourself. The App does not check it or keep it up to date. It only asks again when a price is older than 30 days.</li>
        <li><strong>Conditions:</strong> the App cannot know whether you have owned your wealth for a full lunar year (hawl), what debts you have, or whether other conditions are met.</li>
        <li><strong>Estimates:</strong> for shares you keep for their income, the App suggests counting 30% if you do not know the zakatable part. This is only an estimate.</li>
        <li><strong>Dates:</strong> Hijri dates are calculated and may differ by a day or more from the dates announced where you live. You can correct them by one day in <em>Settings</em>. For the time of zakat fitrah, Ramadan and Eid, follow your local authority.</li>
        <li><strong>Rounding:</strong> amounts are shown rounded, and a suggested payment is rounded up.</li>
      </ul>
      <p>You decide how much zakat you pay, when, and to whom.</p>
    </section>

    <section aria-labelledby="terms-religious-content">
      <h2 id="terms-religious-content">5. Religious Content</h2>
      <ul>
        <li>We have compiled the explanations, verses and hadith in good faith. Translations give the <strong>meaning</strong> only and never replace the Arabic text.</li>
        <li>The content is for general learning. It is not a fatwa, religious ruling or scholarly reference. Naming a source does not mean that its authors have checked or approved the App.</li>
        <li>Please always check with a qualified teacher or scholar before you rely on it.</li>
        <li>If you find a mistake, please tell us (Section 13) so that we can correct it, in shā’ Allāh.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-data">
      <h2 id="terms-data">6. Your Data</h2>
      <ul>
        <li><strong>It is yours.</strong> We do not receive your assets, payments, notes or photos (see the Privacy Policy).</li>
        <li><strong>Restoring a backup</strong> replaces what the App holds on that device. This cannot be undone.</li>
        <li><strong>Your device is the only copy we know of.</strong> Uninstalling the App, clearing its storage, or losing or resetting your device may delete your data for good. <em>Settings → Save a backup</em> puts what you entered in one file, photos included: please do so regularly, and keep the file somewhere else. It is not encrypted. Android's own backup may help too, but it leaves out photos, and we cannot promise that it works.</li>
        <li>The list of payments, also when you share it, is a personal note. It is not a receipt or proof of payment. Please keep the receipts of the institution you pay to, for example for taxes. A photo in the App may not be accepted in their place.</li>
        <li><strong>Photos:</strong> add only photos that you may keep, and please do not photograph people who received your zakat.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-services">
      <h2 id="terms-services">7. Donations and Other Services</h2>
      <ul>
        <li><strong>Donate</strong> opens our page on sociabuzz.com. A donation there supports the development of the App. It is voluntary and unlocks nothing. It is <strong>not zakat</strong>, and we do not pass it on to people who are entitled to zakat. Please do not use it to pay your zakat. Payments and refunds follow the terms of that service.</li>
        <li><strong>Google</strong> search, Google Play, the websites of our sources, your camera and photo apps, and apps you share to have their own terms.</li>
      </ul>
      <p>We do not control these services and are not responsible for them.</p>
    </section>

    <section aria-labelledby="terms-notifications">
      <h2 id="terms-notifications">8. Notifications</h2>
      <p>The verse of the day and the reminders of your zakat date are local notifications. They may be late or not appear, for example because of battery saving, Do Not Disturb or missing permission. Please do not rely on the App as your only reminder to pay zakat.</p>
    </section>

    <section aria-labelledby="terms-ip">
      <h2 id="terms-ip">9. Intellectual Property</h2>
      <p>The App, including its design, code, name and the pictures of each kind of zakat, belongs to TARRA Soft or its licensors and is protected by law. Third-party materials are used under their own licences and remain the property of their owners. These are the fonts, the line icons, the software components listed under <em>Settings → Licences</em>, and the picture of a bag with gold in the App's icon. That picture is by financialicons.com, is used under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, and was changed by us. The words of the Qur’an and Sunnah belong to no one. Our rights cover only our own presentation.</p>
      <p>If you send us suggestions, you allow us to use them to improve the App without any obligation to you.</p>
    </section>

    <section aria-labelledby="terms-liability">
      <h2 id="terms-liability">10. Disclaimers and Limitation of Liability</h2>
      <p>To the maximum extent permitted by law:</p>
      <ul>
        <li>the App is provided <strong>"as is" and "as available"</strong>. We work hard to keep it correct and reliable, but we do not guarantee that calculations, dates or content are free of mistakes, or that the App runs without interruption on every device;</li>
        <li>TARRA Soft is not liable for indirect, incidental, special or consequential damages from your use of the App, including zakat that was paid too low, too high, late or not at all, lost data, or missed notifications;</li>
        <li>because the App is free, our total liability for any claim relating to it is limited to USD 10.</li>
      </ul>
      <p>Nothing in these Terms limits liability or consumer rights that cannot be limited by law, such as liability for fraud, or for death or personal injury caused by negligence.</p>
    </section>

    <section aria-labelledby="terms-ending">
      <h2 id="terms-ending">11. Changes and Ending</h2>
      <p>We may update, change or stop offering the App. You may stop using it at any time by uninstalling it. We may end your licence if you seriously breach these Terms. Sections 4–7 and 9–12 continue after that.</p>
      <p>We may also update these Terms and will then change the "Last updated" date above. For important changes, we will show a notice in the App or on its Google Play page before they take effect. If you keep using the App after that, you accept the updated Terms.</p>
    </section>

    <section aria-labelledby="terms-law">
      <h2 id="terms-law">12. Governing Law and Disputes</h2>
      <ul>
        <li>These Terms are governed by the laws of the <strong>Republic of Indonesia</strong>, without affecting mandatory consumer rights you have under the law of the country where you live.</li>
        <li>We would always prefer to resolve a concern amicably (<em>musyawarah</em>), so please contact us first. If that does not work within 30 days, the dispute may be brought before the competent court in <strong>Malang, Indonesia</strong>, unless your local consumer law gives you the right to use your own courts.</li>
        <li>If a part of these Terms is found unenforceable, the rest remains in effect. These Terms, the Privacy Policy and the Google Play Terms of Service together form the entire agreement about the App.</li>
      </ul>
    </section>

    <section aria-labelledby="terms-contact">
      <h2 id="terms-contact">13. Contact</h2>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></li>
        <li><strong>Post:</strong> TARRA Soft, Jl. Cakalang 253A, Malang, East Java, Indonesia</li>
      </ul>
    </section>

    <p class="legal-bismillah">May Allah accept your zakat and purify and bless what remains. Āmīn.</p>
  </LegalDocumentShell>
</template>
