import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — VoxelScan",
  description: "VoxelScan Privacy Policy. Learn how we handle your data.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      {/* Header */}
      <header className="border-b border-white/5 px-6 py-4">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00D4FF, #7B2FFF)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
            VoxelScan
          </Link>
          <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold mb-2">Privacy Policy</h1>
          <p className="text-gray-500 text-sm mb-12">Last updated: April 9, 2026</p>

          <div className="prose prose-invert prose-sm max-w-none space-y-10">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Introduction</h2>
              <p className="text-gray-400 leading-relaxed">
                Nextechia (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates the VoxelScan mobile application (the &quot;App&quot;). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our App. Please read this policy carefully. If you disagree with its terms, please discontinue use of the App.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Information We Collect</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                VoxelScan is designed with privacy first. The App processes 3D scan data exclusively on your device using Apple&apos;s ARKit and LiDAR frameworks. We do not upload scan data to any server.
              </p>
              <h3 className="text-base font-semibold text-white mb-2">2.1 Data processed locally (never uploaded)</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>LiDAR depth data and 3D point cloud data</li>
                <li>Camera frames during scanning sessions</li>
                <li>3D mesh geometry and topology</li>
                <li>Exported 3D model files (stored on your device)</li>
              </ul>
              <h3 className="text-base font-semibold text-white mb-2 mt-4">2.2 Analytics data (anonymized)</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>Crash reports and diagnostic data via Apple&apos;s built-in crash reporting (if enabled in iOS settings)</li>
                <li>Anonymous usage statistics (feature usage counts, session duration)</li>
                <li>Device model and iOS version for compatibility purposes</li>
              </ul>
              <p className="text-gray-400 leading-relaxed mt-4">
                No personal identifiers are collected. Analytics data is anonymized before transmission and cannot be traced back to individual users.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Camera and LiDAR Access</h2>
              <p className="text-gray-400 leading-relaxed">
                VoxelScan requires access to your device&apos;s camera and LiDAR sensor to provide 3D scanning functionality. Camera and LiDAR data are processed in real time on your device and are never transmitted to our servers. You can revoke camera access at any time in iOS Settings &gt; VoxelScan &gt; Camera.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Data Storage</h2>
              <p className="text-gray-400 leading-relaxed">
                All 3D scan files and models are stored locally on your device. VoxelScan does not use cloud storage. You have full control over your scan files through the iOS Files app and through the export functionality within VoxelScan.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Third-Party Services</h2>
              <p className="text-gray-400 leading-relaxed mb-3">
                VoxelScan uses the following Apple frameworks that may be subject to Apple&apos;s privacy policies:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>ARKit — Augmented Reality processing</li>
                <li>SceneKit — 3D rendering</li>
                <li>Metal — GPU-accelerated computation</li>
                <li>StoreKit — In-app purchases (if applicable)</li>
              </ul>
              <p className="text-gray-400 leading-relaxed mt-3">
                We do not share data with any third-party analytics platforms, advertising networks, or data brokers.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Children&apos;s Privacy</h2>
              <p className="text-gray-400 leading-relaxed">
                VoxelScan does not knowingly collect personal information from children under 13. The App is rated 4+ on the App Store and contains no user-generated content features, social features, or data collection targeting children.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Your Rights</h2>
              <p className="text-gray-400 leading-relaxed mb-3">
                Since VoxelScan processes all data locally on your device and collects only anonymized analytics, your rights include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>Revoking camera/LiDAR access at any time via iOS Settings</li>
                <li>Opting out of analytics via iOS Settings &gt; Privacy &gt; Analytics &amp; Improvements</li>
                <li>Deleting all scan files through the App or iOS Files</li>
                <li>Uninstalling the App to remove all local data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Changes to This Policy</h2>
              <p className="text-gray-400 leading-relaxed">
                We may update this Privacy Policy periodically. We will notify you of significant changes through an in-app notice or by updating the &quot;Last updated&quot; date above. Continued use of the App after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">9. Contact Us</h2>
              <p className="text-gray-400 leading-relaxed">
                For privacy-related questions or concerns, contact us at:
              </p>
              <div className="mt-3 p-4 rounded-xl"
                style={{ background: "rgba(0, 212, 255, 0.05)", border: "1px solid rgba(0, 212, 255, 0.1)" }}>
                <p className="text-white font-medium">Nextechia</p>
                <p className="text-gray-400 text-sm">Email: <a href="mailto:privacy@nextechia.com" className="text-cyan-400 hover:underline">privacy@nextechia.com</a></p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
