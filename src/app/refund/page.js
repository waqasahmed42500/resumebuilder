import Header from "../Component/Header";
import Footer from "../Component/Home/footer";

export const metadata = {
  title: "Refund Policy | Resuvix",
  description: "Read the Resuvix refund policy for our digital resume download services.",
};

export default function RefundPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pt-24 pb-12 text-slate-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm sm:p-12">
            <h1 className="mb-8 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Refund Policy
            </h1>
            <div className="prose prose-slate max-w-none">
              <p className="lead text-lg text-slate-600">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
              
              <h2 className="mt-8 mb-4 text-2xl font-bold text-slate-900">1. Digital Products</h2>
              <p className="mb-4">
                Due to the nature of digital products, our resume PDF downloads are generally non-refundable once the download has been initiated or completed. When you purchase a resume download on Resuvix, you are purchasing a digital good that cannot be "returned."
              </p>

              <h2 className="mt-8 mb-4 text-2xl font-bold text-slate-900">2. Exceptions</h2>
              <p className="mb-4">
                We want you to be completely satisfied with your resume. We will consider a refund within <strong>14 days</strong> of your purchase under the following circumstances:
              </p>
              <ul className="mb-4 list-disc pl-6 space-y-2">
                <li>You were charged multiple times for the same resume download due to a technical error.</li>
                <li>The downloaded PDF file is corrupted or cannot be opened, and our support team is unable to resolve the issue for you.</li>
                <li>There was a critical failure in the system that prevented the generation of your resume, and you did not receive your file.</li>
              </ul>

              <h2 className="mt-8 mb-4 text-2xl font-bold text-slate-900">3. How to Request a Refund</h2>
              <p className="mb-4">
                To request a refund, please contact our support team through our <a href="/contact" className="text-emerald-600 hover:underline">Contact page</a>. Please include:
              </p>
              <ul className="mb-4 list-disc pl-6 space-y-2">
                <li>Your name and email address used for the purchase.</li>
                <li>Your order or transaction ID (provided by Paddle in your receipt).</li>
                <li>A brief explanation of why you are requesting a refund.</li>
              </ul>
              <p className="mb-4">
                Our payments are securely processed by <strong>Paddle.com</strong>. Depending on the situation, the refund will be processed directly through Paddle and returned to your original payment method. Please allow 3-5 business days for the funds to appear in your account after a refund is approved.
              </p>

              <h2 className="mt-8 mb-4 text-2xl font-bold text-slate-900">4. Contact Us</h2>
              <p className="mb-4">
                If you have any questions about our Refund Policy, please contact us at support@resuvix.com or via our <a href="/contact" className="text-emerald-600 hover:underline">Contact page</a>.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
