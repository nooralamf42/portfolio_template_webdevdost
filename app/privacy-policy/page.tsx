import * as motion  from "motion/react-client";
import { BIO } from "@/data";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen p-6 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="my-container w-full"
      >
        <h1 className="text-3xl font-bold mb-6 text-white">Privacy Policy</h1>

        <p className=" ">
          Welcome to <span className="font-semibold">{BIO.website}</span>. {BIO.description}
        </p>

        <h2 className="text-xl font-semibold   text-white">Information Collected</h2>
        <p className=" ">
          This website does not collect personal information directly. However, standard analytics tools may collect non‑personal data such as browser type, device info, and anonymous usage statistics.
        </p>

        <h2 className="text-xl font-semibold   text-white">Use of Information</h2>
        <p className=" ">
          Any collected data is used solely to understand website performance and improve the user experience. No personal data is sold or shared.
        </p>

        <h2 className="text-xl font-semibold   text-white">Third‑Party Services</h2>
        <p className=" ">
          This site may use services like Google Analytics, GitHub embeds, YouTube embeds, etc. These providers may collect anonymous usage data based on their privacy policies.
        </p>

        <h2 className="text-xl font-semibold   text-white">External Links</h2>
        <p className=" ">
          Some pages include links to external platforms such as GitHub, LinkedIn, or YouTube. Once you leave this site, their respective privacy policies apply.
        </p>

        <h2 className="text-xl font-semibold   text-white">Changes to This Policy</h2>
        <p className=" ">
          This Privacy Policy may be updated from time to time. Updates will be reflected on this page with the latest revision date.
        </p>

        <h2 className="text-xl font-semibold   text-white">Contact</h2>
        <p className="mb-8 ">
          For questions or concerns, feel free to reach out via the contact section on this website.
        </p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={`https://${BIO.website}`}
          className="inline-block px-5 py-3 bg-white text-black rounded-xl font-semibold shadow-md hover:bg-gray-200 transition"
        >
          Back to Homepage
        </motion.a>
      </motion.div>
    </div>
  );
}
