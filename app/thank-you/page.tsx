import { Header } from "@/components/Header";

const WHATSAPP_URL = "https://wa.me/9779817349252?text=Hi%2C%20I%20just%20submitted%20the%20form%20for%20the%20Free%20Digital%20Marketing%20Consultation.%20I%27d%20like%20to%20know%20the%20next%20steps.";
// TODO: Add the Vimeo URL here and render its responsive iframe when supplied.
const VIMEO_URL = "";

export default function ThankYouPage() {
  return (
    <main className="page-shell min-h-screen">
      <Header />
      <section className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-20 pt-12 text-center sm:pt-20">
        <div className="fade-in rounded-[2rem] border border-border bg-surface px-6 py-10 shadow-blue sm:px-12 sm:py-14">
          <h1 className="text-balance text-4xl font-extrabold leading-tight text-white sm:text-5xl">Congratulations! Your Request Is In.</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">Thank you for booking your free 1-hour AI Marketing Consultation Call.</p>
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-border bg-background p-5 text-left">
            <p className="font-semibold text-white">Next steps:</p>
            <ul className="mt-3 space-y-3 text-muted">
              <li className="flex gap-3"><span className="text-primary-light">01</span><span>Watch the short video below.</span></li>
              <li className="flex gap-3"><span className="text-primary-light">02</span><span>Message us on WhatsApp so we can confirm your call.</span></li>
            </ul>
          </div>
          {VIMEO_URL ? <div className="mt-8 aspect-video overflow-hidden rounded-2xl"><iframe className="h-full w-full" src={VIMEO_URL} title="Digital Martin" allow="fullscreen" /></div> : null}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#25D366] px-6 py-3 font-bold text-[#06150c] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-surface">Message Us on WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
