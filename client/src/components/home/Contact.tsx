import { useState, type FormEvent } from "react";

const whatsappNumber = "+2348030507512";

export default function Contact() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message.trim())}`;
    const whatsappWindow = window.open(url, "_blank");

    if (!whatsappWindow) {
      setStatus("error");
      return;
    }

    whatsappWindow.opener = null;
    setStatus("done");
  }

  return (
    <section id="contact" className="mx-auto mt-24 max-w-4xl px-6">
      <div className="rounded-3xl bg-teal p-8 text-white md:p-14">
        <h2 className="text-3xl font-bold">Send us a message</h2>
        <p className="mt-2 text-white/80">
          Tell us about your project or tutoring inquiry on WhatsApp.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setStatus("idle");
            }}
            aria-label="Your message"
            placeholder="Write your message..."
            className="w-full resize-y rounded-2xl bg-white px-5 py-3 text-ink"
          />
          <button className="self-start rounded-full bg-sun px-7 py-3 font-semibold text-ink">
            Send on WhatsApp
          </button>
        </form>
        <p role="status" className="mt-3 text-sm">
          {status === "done" &&
            "WhatsApp opened with your message. Send it there to complete delivery."}
          {status === "error" &&
            "Could not open WhatsApp. Allow pop-ups and try again."}
        </p>
      </div>
    </section>
  );
}
