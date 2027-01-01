<script setup lang="ts">
import LegalDocumentShell from "~/components/legal/LegalDocumentShell.vue";

definePageMeta({ i18n: false });

const runtimeConfig = useRuntimeConfig();
const canonicalUrl = String(runtimeConfig.public.siteUrl).replace(/\/+$/, "") + "/privacy/zakat-calculator";
const isIndexable = String(runtimeConfig.public.siteIndexable) === "true";
const title = "Zakat Calculator Privacy Policy | TARRA Soft";
const description = "Learn what information Zakat Calculator keeps on your device, how backups and receipt photos work, and who is involved when you use certain features.";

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
    eyebrow="TARRA SOFT / ZAKAT CALCULATOR / PRIVACY"
    description="Zakat Calculator helps you work out and keep track of your zakat without telling us anything about it. Your assets, payments, notes and photos stay on your device unless you choose to share or back them up."
    last-updated="January 1, 2027"
    last-updated-date="2027-01-01"
    app-name="Zakat Calculator"
    application-id="com.tarra.zakat"
  >
    <p><strong>Applies to:</strong> Zakat Calculator (<code>com.tarra.zakat</code>) for Android, version 1.2.0 and later.</p>
    <p class="legal-bismillah">Bismillāhir-Raḥmānir-Raḥīm.</p>
    <p>Your wealth and your zakat are between you and Allah. Zakat Calculator helps you work out and keep track of your zakat without telling us anything about it. This Privacy Policy explains, in plain language, what information the App handles, where it is kept, and who else is involved when you use certain features.</p>

    <section aria-labelledby="privacy-summary">
      <h2 id="privacy-summary">1. Summary at a Glance</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Question</th><th>Short answer</th></tr></thead>
          <tbody>
            <tr><td>Do we collect or store your personal data on our servers?</td><td><strong>No.</strong> There are no user accounts and no servers that receive your data.</td></tr>
            <tr><td>Where are your assets, payments, notes and photos kept?</td><td><strong>Only on your device</strong>, in the App's private storage, in your own Android backup if you have that turned on (without photos), and in backup files that you save yourself (Section 7).</td></tr>
            <tr><td>Are photos uploaded?</td><td><strong>No.</strong> There is no online storage. They leave your device only if you share them or save them in a backup file yourself.</td></tr>
            <tr><td>Does the App contain ads, advertising IDs or analytics/tracking SDKs?</td><td><strong>No.</strong></td></tr>
            <tr><td>Does the App sell anything or take payments?</td><td><strong>No.</strong> The App only calculates and records. It never moves money.</td></tr>
            <tr><td>Does the App connect to the internet by itself?</td><td><strong>No.</strong> It doesn't have the Android permission for internet access. Links open in other apps.</td></tr>
            <tr><td>How do you delete everything?</td><td>Uninstall the App, or clear its storage in Android Settings.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="privacy-who">
      <h2 id="privacy-who">2. Who We Are</h2>
      <p>Zakat Calculator is developed and published by <strong>TARRA Soft</strong> ("<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>"), Jl. Cakalang 253A, Malang, East Java, Indonesia.</p>
      <p>For the purposes of data-protection law, we would be the controller of any personal data we process. In practice, as explained below, we do not receive personal data through the App. If you email us, we receive what you include in your email (see Section 10).</p>
    </section>

    <section aria-labelledby="privacy-scope">
      <h2 id="privacy-scope">3. Scope</h2>
      <p>This Policy covers the Zakat Calculator mobile application and its notifications (together, the "<strong>App</strong>"). It does not cover websites, apps or services that the App opens. Those have their own privacy policies (see Section 5).</p>
    </section>

    <section aria-labelledby="privacy-information">
      <h2 id="privacy-information">4. Information Kept Only on Your Device</h2>
      <p>The App stores the following in its private storage on your device. It is never sent to us.</p>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Category</th><th>Examples</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td>Assets</td><td>Amounts you enter for gold, silver, income, savings, livestock, investments and trade, with details such as karat, jewelry you wear, or the part of shares that counts</td><td>To calculate the zakat that is due</td></tr>
            <tr><td>Zakat payments</td><td>Kind of zakat, amount, unit, date, the year it is for, the prices of gold and silver on that day, for how many animals money was given, and the note you may add</td><td>To list your payments by year, to show what is left to pay, and to remember them on the same Hijri date of a later year</td></tr>
            <tr><td>Photos of receipts</td><td>Up to three for each payment, only if you add them</td><td>To keep a receipt with its payment</td></tr>
            <tr><td>Zakat of each year</td><td>The day on which you give zakat, and the zakat you confirmed for each year</td><td>To show what is due, and to remind you</td></tr>
            <tr><td>Prices</td><td>The price of gold and silver you enter, and the day you entered it</td><td>To calculate the nisab (the minimum amount)</td></tr>
            <tr><td>Learning and checklists</td><td>Topics you have read, requirements you have ticked</td><td>To show your progress</td></tr>
            <tr><td>Settings</td><td>Choices where scholars differ, the correction of the Hijri calendar, which notifications are on, whether earlier payments are shown on Home, light or dark, which introductions and notes you have seen or hidden</td><td>To remember your choice</td></tr>
          </tbody>
        </table>
      </div>
      <p>What you type into a calculator is used for the calculation on your device. It is stored only if you keep it in My Assets or record a payment.</p>
      <p>Notes are free text. Please think about whether you want to write down names of people who received your zakat.</p>
      <p><strong>Photos.</strong> A photo is taken with your phone's camera app or chosen in Android's photo picker, so the App sees only the photos you give it. It keeps a smaller copy in its private folder, without the information that cameras add, such as the place where the photo was taken. This copy isn't in your gallery. A photo you <strong>choose</strong> also stays where it was. A photo you <strong>take</strong> is handed to the App, though some camera apps keep one of their own. Full-size copies that arrive in the App's temporary folder are deleted as soon as the smaller one is saved, or at the next start if something went wrong. The same happens to the copy of a backup file that you restore. Please don't photograph people who received your zakat.</p>
      <p>We do <strong>not</strong> receive any of this. We do <strong>not</strong> ask for or store your name, email address, phone number, location, contacts, or bank or card details.</p>
    </section>

    <section aria-labelledby="privacy-others">
      <h2 id="privacy-others">5. Others Involved When You Use Certain Features</h2>
      <p>These features start only when you tap them. The one exception is the review window of Google Play, see below. The other app or website then receives what any such request includes, such as your IP address, and handles it under its own privacy policy.</p>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Feature</th><th>What happens</th><th>Who handles it</th></tr></thead>
          <tbody>
            <tr><td><strong>Find it on the web</strong>, beside the price of gold, silver or rice</td><td>Opens a Google search for a general question, such as "24 karat gold price per gram", in your browser. None of your amounts are included.</td><td>Google and your browser</td></tr>
            <tr><td><strong>Rate the App</strong> and the review window</td><td>Uses Google Play. Your review and Google account are handled by Google. Google Play may show the review window after you save a payment, or after you have read the four basic lessons.</td><td>Google Play</td></tr>
            <tr><td><strong>More apps</strong></td><td>Opens another app of ours if it is installed, or its page on Google Play</td><td>Google Play</td></tr>
            <tr><td><strong>Donate</strong></td><td>Opens our page on sociabuzz.com in your browser. Whatever you enter there, including payment details, goes to that service and its payment providers. We may see the name and message you choose to leave there.</td><td>SociaBuzz</td></tr>
            <tr><td><strong>Share</strong></td><td>Opens Android's share window with a verse, a greeting or a text about the App. It goes only where you choose.</td><td>The app you choose</td></tr>
            <tr><td><strong>Share payments</strong></td><td>Opens Android's share window with a list of your payments of a year: dates, amounts and notes, and photos if you turn that on. It goes only where you choose.</td><td>The app you choose</td></tr>
            <tr><td><strong>Save a backup</strong></td><td>Opens Android's share window with one file that holds what is listed in Section 4, except whether the App is light or dark and which introductions and notes you have seen or hidden. It goes only where you choose, such as your files or a cloud drive. The file is <strong>not encrypted</strong>: whoever has it can read it.</td><td>The app you choose</td></tr>
            <tr><td><strong>Sources</strong> of a lesson</td><td>Opens the page of the source in your browser</td><td>The website of the source</td></tr>
            <tr><td><strong>Privacy Policy</strong> link</td><td>Opens a web page in your browser</td><td>The website that hosts it</td></tr>
          </tbody>
        </table>
      </div>
      <p>Google may give us <strong>aggregated statistics</strong> in Google Play Console, such as numbers of installs, ratings, and crash reports from people who have chosen to share diagnostics from their device. They do not contain your assets or payments.</p>
      <p>Google's privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></p>
      <p><strong>Notifications.</strong> The verse of the day and the reminders of your zakat date are <strong>local notifications</strong> that your device schedules. They are not sent from a server. The reminders name the date, but no amounts.</p>
      <p><strong>Sharing files.</strong> While you share a backup file or photos, a temporary copy is kept in the App's private folder so that the other app can read it. It is deleted the next time you share a file, or when you open the App a day or more later.</p>
      <p><strong>Copying.</strong> When you tap an amount to copy it, it is placed on your device's clipboard, where the app you paste it into can read it.</p>
    </section>

    <section aria-labelledby="privacy-permissions">
      <h2 id="privacy-permissions">6. Device Permissions</h2>
      <div class="legal-table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Why the App uses it</th></tr></thead>
          <tbody>
            <tr><td>Notifications (<code>POST_NOTIFICATIONS</code>)</td><td>Showing the verse of the day and the reminders of your zakat date. Android asks you first, once you set a zakat date, restore a backup that has one, or turn notifications on, and you can take it back at any time.</td></tr>
            <tr><td>Run at startup (<code>RECEIVE_BOOT_COMPLETED</code>)</td><td>Scheduling these notifications again after the device restarts</td></tr>
            <tr><td>Vibration (<code>VIBRATE</code>)</td><td>A short vibration with a notification</td></tr>
            <tr><td>App icon badges (several, named after phone makers such as Samsung and Huawei)</td><td>Showing a badge on the App's icon. They come with the notification component we use.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The App does <strong>not</strong> ask for internet access, location, contacts, camera, microphone, photos, files, calls or SMS. Taking and choosing photos and files is done by apps of your phone, which hand over only what you choose.</p>
    </section>

    <section aria-labelledby="privacy-data">
      <h2 id="privacy-data">7. Keeping and Deleting Your Data</h2>
      <p>Your data stays on your device until you delete it. You are in control:</p>
      <ul>
        <li><strong>Delete single items:</strong> remove assets and payments in the App. The photos of a payment are deleted with it. Remove a single photo by editing its payment.</li>
        <li><strong>Delete everything:</strong> uninstall the App, or go to <em>Android Settings → Apps → Zakat Calculator → Storage → Clear storage</em>.</li>
        <li><strong>Android backup:</strong> if backup is turned on for your device, Android may save the App's data in your Google account, and put it back when you install the App again. Google handles that copy under its own policies, and we cannot see it. Photos are left out of the backup in your Google account; a direct transfer to a new phone can include them. You can turn this off or delete the backup in your Android and Google settings.</li>
        <li><strong>Backup files:</strong> a file you saved stays where you put it, also after you uninstall the App. Delete it there.</li>
        <li><strong>Emails you send us</strong> are kept only as long as needed to answer you, and are then deleted unless the law requires us to keep them.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-rights">
      <h2 id="privacy-rights">8. Your Rights</h2>
      <p>Depending on where you live, you may have rights over your personal data, such as access, correction, deletion, restriction, objection, portability and withdrawing consent. Such rights exist under Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022), the EU/UK GDPR, and US state laws such as the CCPA/CPRA.</p>
      <p>Because we do not receive your data through the App, there is normally nothing for us to look up or delete. You can see, change and delete it yourself in the App. For anything you have sent us by email, contact us (Section 10).</p>
      <p>We do <strong>not sell or share</strong> personal information. You also have the right to complain to your local data-protection authority.</p>
    </section>

    <section aria-labelledby="privacy-security">
      <h2 id="privacy-security">9. Security, Children and International Transfers</h2>
      <ul>
        <li><strong>Security:</strong> the App's data is kept in Android's private app storage, which other apps cannot normally read. The App adds no password or encryption of its own, also not to photos and backup files, so please protect your device with a screen lock.</li>
        <li><strong>Children:</strong> the App is for a general audience and collects no personal data from anyone, including children.</li>
        <li><strong>International transfers:</strong> we do not transfer your data, because we do not receive it. The services in Section 5 may process data in other countries under their own safeguards.</li>
      </ul>
    </section>

    <section aria-labelledby="privacy-changes-contact">
      <h2 id="privacy-changes-contact">10. Changes and Contact</h2>
      <p>We may update this Policy when the App changes. We will then change the "Last updated" date above. For important changes, we will also show a notice in the App or on its Google Play page before they take effect.</p>
      <p>If you have questions about your privacy, please contact us:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:flias.test@gmail.com">flias.test@gmail.com</a></li>
        <li><strong>Post:</strong> TARRA Soft, Jl. Cakalang 253A, Malang, East Java, Indonesia</li>
      </ul>
    </section>

    <p class="legal-bismillah">JazakAllahu khayran for trusting Zakat Calculator.</p>
  </LegalDocumentShell>
</template>
