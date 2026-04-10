import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support — VoxelScan",
  description: "Get help with VoxelScan. Contact support, FAQs, and troubleshooting.",
};

const faqs = [
  {
    q: "Which devices support VoxelScan?",
    a: "VoxelScan requires a LiDAR sensor. Compatible devices: iPhone 12 Pro, 12 Pro Max, 13 Pro, 13 Pro Max, 14 Pro, 14 Pro Max, 15 Pro, 15 Pro Max, 16 Pro, 16 Pro Max, and iPad Pro 2020 or later. iOS 16.0 or later required.",
  },
  {
    q: "Why is my scan incomplete or has holes?",
    a: "Holes usually appear when surfaces were not captured from all angles. Try scanning more slowly, move closer to reflective or dark surfaces, and ensure good lighting. Avoid scanning mirrors, glass, or highly polished metal as LiDAR may struggle with these materials.",
  },
  {
    q: "How do I export to STL for 3D printing?",
    a: "After completing a scan, open the scan in the viewer, tap the Share icon in the top-right corner, select Export, choose STL format, then tap Export. You can share the file directly to your computer via AirDrop, Files, or email.",
  },
  {
    q: "What is USDZ format and how do I use it?",
    a: "USDZ is Apple's augmented reality format. Export a scan as USDZ and share it via Messages, Mail, or AirDrop. The recipient can open it on any Apple device to view the 3D model in AR using AR Quick Look — no app required.",
  },
  {
    q: "My scan is taking too long, what can I do?",
    a: "Scan time depends on object complexity and size. For faster scans: use Object mode for smaller items, keep a steady pace (not too fast, not too slow), and ensure adequate lighting. Most object scans complete in 1-3 minutes.",
  },
  {
    q: "Can I edit or clean up my scans?",
    a: "VoxelScan focuses on capturing high-quality scans. For mesh editing, import your OBJ or PLY export into Blender (free), Meshmixer (free), or ZBrush. For 3D printing cleanup, MeshLab and Meshmixer work well.",
  },
  {
    q: "Is my scan data uploaded to any server?",
    a: "No. All scan processing happens entirely on your device. We never upload LiDAR data, camera frames, or 3D models to any server. Your scans are stored locally and fully under your control.",
  },
  {
    q: "The app crashes during scanning, what should I do?",
    a: "Try: (1) Restart your iPhone, (2) Ensure iOS is up to date, (3) Close other apps to free RAM before scanning, (4) For complex scans, ensure your device has at least 500MB free storage. If crashes persist, contact us with your device model and iOS version.",
  },
];

export default function Support() {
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
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-extrabold mb-4">Support</h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Need help with VoxelScan? We&apos;re here for you. Check the FAQ below or reach out directly.
            </p>
          </div>

          {/* Contact card */}
          <div className="rounded-2xl p-8 mb-16 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(0, 212, 255, 0.06), rgba(123, 47, 255, 0.06))",
              border: "1px solid rgba(0, 212, 255, 0.12)",
            }}>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: "rgba(0, 212, 255, 0.1)", border: "1px solid rgba(0, 212, 255, 0.2)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="16" rx="3" stroke="#00D4FF" strokeWidth="1.5"/>
                    <path d="M2 7L12 13L22 7" stroke="#00D4FF" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div className="font-semibold text-white text-sm mb-1">Email Support</div>
                <a href="mailto:support@nextechia.com" className="text-cyan-400 text-sm hover:underline">
                  support@nextechia.com
                </a>
                <p className="text-gray-500 text-xs mt-1">Response within 24 hours</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: "rgba(123, 47, 255, 0.1)", border: "1px solid rgba(123, 47, 255, 0.2)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="#7B2FFF" strokeWidth="1.5"/>
                    <path d="M12 8V12M12 16H12.01" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="font-semibold text-white text-sm mb-1">FAQ Below</div>
                <p className="text-gray-400 text-sm">Common questions answered</p>
                <p className="text-gray-500 text-xs mt-1">Instant answers</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: "rgba(0, 64, 255, 0.1)", border: "1px solid rgba(0, 64, 255, 0.2)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" stroke="#0040FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="font-semibold text-white text-sm mb-1">GitHub Issues</div>
                <a href="#" className="text-blue-400 text-sm hover:underline">
                  Report a bug
                </a>
                <p className="text-gray-500 text-xs mt-1">For technical issues</p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="group rounded-2xl overflow-hidden"
                  style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                  <summary className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors list-none">
                    <span className="font-semibold text-white text-sm pr-4">{faq.q}</span>
                    <div className="w-5 h-5 flex-shrink-0 text-gray-500 group-open:rotate-180 transition-transform">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </summary>
                  <div className="px-6 pb-5 border-t border-white/5">
                    <p className="text-gray-400 text-sm leading-relaxed pt-4">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Still need help */}
          <div className="mt-16 text-center">
            <p className="text-gray-500 mb-4">Still can&apos;t find what you need?</p>
            <a href="mailto:support@nextechia.com"
              className="inline-block px-8 py-4 rounded-2xl font-semibold text-white"
              style={{
                background: "linear-gradient(135deg, #00D4FF, #0040FF)",
                boxShadow: "0 10px 30px rgba(0, 212, 255, 0.2)",
              }}>
              Contact Support
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
