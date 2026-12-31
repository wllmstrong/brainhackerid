import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/content';

const INQUIRY_TOPICS = [
  'Konsultasi Strategi Bisnis',
  'Workshop & In-House Training',
  'Keynote Speaker / Seminar',
  'Audit Perilaku Konsumen',
];

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.contactEmail}`;

export function ContactSection() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sendFailed, setSendFailed] = useState(false);
  const [activationNotice, setActivationNotice] = useState(false);

  const emailSubject = `[${PROFILE.brand}] ${topic} — ${name}`;
  const formattedBrief = `Permintaan ${topic} — ${PROFILE.brand}\nNama: ${name}\nOrganisasi: ${organization || '-'}\nEmail Pengirim: ${email}\n\nPesan:\n${message}`;
  const mailtoHref = `mailto:${PROFILE.contactEmail}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Mohon lengkapi nama, alamat email, dan ringkasan kebutuhan Anda.');
      setSendFailed(false);
      return;
    }

    setError(null);
    setSendFailed(false);
    setActivationNotice(false);
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: emailSubject,
          _template: 'table',
          _replyto: email.trim(),
          _honey: honeypot,
          Nama: name.trim(),
          Organisasi: organization.trim() || '-',
          Email: email.trim(),
          Topik: topic,
          Pesan: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      if (!response.ok || payload?.success === 'false' || payload?.success === false) {
        const msg = payload?.message || '';
        if (msg.toLowerCase().includes('activat')) {
          setActivationNotice(true);
          setSubmitted(true);
          return;
        }
        throw new Error(msg || 'Gagal mengirim pesan otomatis.');
      }

      setSubmitted(true);
    } catch {
      setSendFailed(true);
      setError(
        `Pengiriman otomatis sedang tidak dapat menjangkau server email. Anda tetap bisa mengirim langsung ke ${PROFILE.contactEmail} atau menyalin pesan di bawah.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setTopic(INQUIRY_TOPICS[0]);
    setMessage('');
    setSubmitted(false);
    setError(null);
    setSendFailed(false);
    setActivationNotice(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted iframes
    }
  };

  return (
    <section id="kontak" className="bg-[#F8F6F1]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#8C2323]">
              Kolaborasi &amp; Konsultasi
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1C1917] lg:text-[2.25rem]">
              Diskusikan tantangan strategis bisnis Anda.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Tersedia untuk pendampingan strategi bisnis, audit perilaku
              konsumen, lokakarya eksekutif, serta undangan pembicara seminar di
              Indonesia.
            </p>

            <dl className="mt-8 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] text-sm">
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#78716C]">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${PROFILE.contactEmail}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] underline decoration-[#C8C0B4] underline-offset-4 hover:decoration-[#8C2323] hover:text-[#8C2323]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {PROFILE.contactEmail}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#78716C]">Basis</dt>
                <dd className="mt-1 text-[#1C1917]">{PROFILE.city}</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#78716C]">
                  Kanal YouTube
                </dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] underline decoration-[#C8C0B4] underline-offset-4 hover:decoration-[#8C2323] hover:text-[#8C2323]"
                  >
                    {PROFILE.youtubeHandle}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#78716C]">
                  Arsip Artikel
                </dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE.driveFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] underline decoration-[#C8C0B4] underline-offset-4 hover:decoration-[#8C2323] hover:text-[#8C2323]"
                  >
                    Folder Arsip PDF BRAINHACKER.ID
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E2DDD3] bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4D2B]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {activationNotice
                        ? 'Menunggu Aktivasi Pertama Email'
                        : 'Pesan Berhasil Terkirim'}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#1C1917]">
                      Terima kasih, {name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {activationNotice ? (
                        <>
                          Sistem sedang menunggu konfirmasi aktivasi pertama
                          dari inbox{' '}
                          <span className="font-medium text-[#1C1917]">
                            {PROFILE.contactEmail}
                          </span>
                          . Setelah tombol aktivasi diklik satu kali di email
                          tersebut, semua pesan berikutnya akan masuk otomatis.
                        </>
                      ) : (
                        <>
                          Pesan Anda telah dikirim secara otomatis ke{' '}
                          <span className="font-medium text-[#1C1917]">
                            {PROFILE.contactEmail}
                          </span>
                          . Tim kami akan membalas ke alamat{' '}
                          <span className="font-medium text-[#1C1917]">
                            {email}
                          </span>
                          .
                        </>
                      )}
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-4 font-sans text-xs leading-relaxed text-[#1C1917]">
                    {formattedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#8C2323] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#6F1A1A] transition-colors"
                    >
                      Kirim Pesan Lain
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#D6CEBE] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] hover:border-[#1C1917] transition-colors"
                    >
                      {copied ? (
                        <Check
                          className="h-4 w-4 text-[#1E4D2B]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      {copied ? 'Ringkasan Disalin' : 'Salin Ringkasan'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Hidden anti-spam honeypot */}
                  <input
                    type="text"
                    name="_honey"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#1C1917]"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama Anda"
                        className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-3 text-sm text-[#1C1917] focus:border-[#8C2323] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold text-[#1C1917]"
                      >
                        Perusahaan / Organisasi
                      </label>
                      <input
                        id="contact-org"
                        name="organization"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Opsional"
                        className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-3 text-sm text-[#1C1917] focus:border-[#8C2323] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#1C1917]"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@perusahaan.co.id"
                        className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-3 text-sm text-[#1C1917] focus:border-[#8C2323] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#1C1917]"
                      >
                        Topik Kolaborasi
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-3 text-sm text-[#1C1917] focus:border-[#8C2323] focus:bg-white focus:outline-none"
                      >
                        {INQUIRY_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#1C1917]"
                    >
                      Ringkasan Kebutuhan
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ceritakan secara singkat konteks bisnis, jadwal acara, atau topik diskusi yang diharapkan..."
                      className="mt-1.5 w-full rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-3 py-2.5 text-sm leading-relaxed text-[#1C1917] focus:border-[#8C2323] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="space-y-3 rounded-lg border border-[#E5B8B8] bg-[#FDF2F2] p-3.5 text-xs text-[#8C2323]"
                    >
                      <p className="flex items-start gap-2 leading-relaxed">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{error}</span>
                      </p>
                      {sendFailed && (
                        <div className="flex flex-wrap items-center gap-2 pl-6">
                          <a
                            href={mailtoHref}
                            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md bg-[#8C2323] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#6F1A1A]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            Kirim lewat Aplikasi Email
                          </a>
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#D6CEBE] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:border-[#1C1917]"
                          >
                            {copied ? (
                              <Check className="h-3.5 w-3.5 text-[#1E4D2B]" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            {copied ? 'Disalin' : 'Salin Pesan'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#8C2323] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6F1A1A] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2323]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Mengirim Pesan...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Kirim Pesan
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
