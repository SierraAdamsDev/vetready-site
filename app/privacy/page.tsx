import Link from "next/link";

export default function PrivacyPolicy() {
return ( <main className="min-h-screen bg-[#F6F8F5] text-[#17231D]"> <section className="mx-auto max-w-3xl px-6 py-16"> <Link
       href="/"
       className="font-bold text-[#2F6B57]"
     >
← Back to VetReady </Link>


    <h1 className="mt-8 text-4xl font-black">Privacy Policy</h1>
    <p className="mt-3 text-slate-600">Last updated: June 2026</p>

    <div className="mt-10 space-y-8 rounded-3xl bg-white p-8 leading-8 shadow-sm ring-1 ring-[#D9E4DD]">
      <section>
        <h2 className="text-xl font-black">Overview</h2>
        <p className="mt-2 text-slate-700">
          VetReady helps pet owners organize observations, symptoms,
          behavior changes, medications, and veterinarian visit notes.
          VetReady is designed to be private and local-first.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black">Information Stored</h2>
        <p className="mt-2 text-slate-700">
          VetReady may store pet profile information, observation logs,
          symptom records, notes, reminders, and report information entered
          by the user. This information is stored locally on the user's
          device.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black">Data Sharing</h2>
        <p className="mt-2 text-slate-700">
          VetReady does not sell user data. Users may choose to export,
          print, back up, or share reports manually using their device's
          built-in sharing tools.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black">Data Deletion</h2>

        <p className="mt-2 text-slate-700">
          All information entered into VetReady is stored locally on the
          user's device.
        </p>

        <p className="mt-4 text-slate-700">
          Users may delete data at any time by removing pet profiles,
          deleting observation logs, clearing app data through their device
          settings, restoring from a backup, or uninstalling the
          application.
        </p>

        <p className="mt-4 text-slate-700">
          VetReady does not require user accounts and does not store pet
          records on company servers. Because there are no user accounts,
          there is no separate account deletion request process. Removing
          the application or clearing app data removes information stored by
          VetReady on the device.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black">Backups</h2>

        <p className="mt-2 text-slate-700">
          Backup files are created only when initiated by the user.
          VetReady does not automatically upload backup files or pet
          information to company servers.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black">Ads and Tracking</h2>

        <p className="mt-2 text-slate-700">
          VetReady does not use advertising, third-party ad tracking, or
          sell personal information.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black">Veterinary Disclaimer</h2>

        <p className="mt-2 text-slate-700">
          VetReady is not a veterinary medical device and does not provide
          diagnosis, treatment, veterinary advice, or emergency services.
          Users should contact a licensed veterinarian for medical concerns
          involving their pets.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black">Contact</h2>

        <p className="mt-2 text-slate-700">
          For privacy questions, contact Grit & Flow Labs at
          {" "}
          hello@gritandflowlabs.com.
        </p>
      </section>
    </div>
  </section>
</main>
);
}
