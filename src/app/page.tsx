import Image from "next/image";
import { listCookies } from "./cookies";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FFF6E5] via-[#F6E6C9] to-[#EAD3A2] flex flex-col items-center">
      {/* NAVBAR */}
      <nav className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-[#D4AF37]/30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a
            href="#home"
            className="font-extrabold tracking-wide text-[#6B3F26]"
          >
            B-TRIMP
          </a>

          <div className="flex gap-6 text-sm font-medium text-[#6B3F26]">
            <a href="#cookies" className="hover:text-[#D4AF37] transition">
              Produk
            </a>
            <a href="#about" className="hover:text-[#D4AF37] transition">
              Tentang
            </a>
            <a href="#contact" className="hover:text-[#D4AF37] transition">
              Kontak
            </a>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <header
        id="home"
        className="w-full max-w-6xl px-6 py-16 flex flex-col items-center text-center"
      >
        <div className="mb-12 md:mb-16 w-48 md:w-64">
          <Image
            src="/logo-b-trimp.png"
            alt="B-TRIMP Collections Logo"
            width={300}
            height={300}
            className="rounded-full w-full object-cover shadow-[0_12px_40px_rgba(212,175,55,0.35)]"
          />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide text-[#6B3F26]">
          B-TRIMP Collections
        </h1>
        <p className="mt-3 text-[#8A5A3C] text-lg">Premium Homemade Cookies</p>
      </header>

      {/* PRODUK */}
      <section id="cookies" className="w-full max-w-6xl px-6 py-12 transition ">
        <h2 className="text-3xl font-semibold text-[#6B3F26] text-center mb-10">
          Signature Cookies
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {listCookies.map((item) => (
            <div
              key={item.name}
              className="group bg-white/80 backdrop-blur border border-[#D4AF37]/40
              rounded-2xl overflow-hidden
              shadow-[0_10px_25px_rgba(0,0,0,0.15)]
              hover:shadow-[0_18px_40px_rgba(212,175,55,0.35)]
              transition"
            >
              <div className="relative w-full aspect-square">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 50vw,
                         (max-width: 1024px) 33vw,
                         25vw"
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-4 text-center">
                <p className="text-[#6B3F26] font-semibold tracking-wide">
                  {item.name}
                </p>
                <p className="mt-1 text-[#8A5A3C] font-medium">
                  Rp {item.price} / toples
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="w-full max-w-4xl px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold text-[#6B3F26] mb-6">
          Tentang Kami
        </h2>

        <p className="text-[#8A5A3C] leading-relaxed">
          B-TRIMP Collections adalah usaha keluarga yang menghadirkan berbagai
          macam kue rumahan premium dengan cita rasa khas dan kualitas terbaik.
          Setiap kue dibuat secara homemade, menggunakan bahan pilihan, tanpa
          pengawet, dan diproduksi dengan penuh perhatian untuk menjaga rasa dan
          kebersihan.
          <br />
          <br />
          Kami berkomitmen untuk menghadirkan produk yang tidak hanya lezat,
          tetapi juga layak menjadi bagian dari momen spesial keluarga Anda.
        </p>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="w-full bg-gradient-to-r from-[#6B3F26] to-[#8A5A3C] py-16 px-6 text-center"
      >
        <h2 className="text-3xl font-semibold text-[#F5E6B3] mb-4">
          Kontak & Pemesanan
        </h2>

        <p className="text-[#FFF6E5] mb-8">
          Untuk pemesanan dan informasi lebih lanjut, silakan hubungi kami
          melalui WhatsApp.
        </p>

        <a
          href="https://wa.me/6285323999979"
          target="_blank"
          className="inline-block bg-gradient-to-r from-[#D4AF37] to-[#E6C55A]
          text-[#4A2C1A] font-bold px-10 py-4 rounded-full
          shadow-[0_10px_30px_rgba(212,175,55,0.45)]
          hover:opacity-90 transition"
        >
          WhatsApp Order
        </a>

        <p className="mt-6 text-sm text-[#F5E6B3]">
          Jam Operasional: Setiap Hari · 08.00 – 20.00
        </p>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-sm text-[#6B3F26] tracking-wide text-center px-4">
        © {new Date().getFullYear()} B-TRIMP Collections · Premium Homemade
        Cookies
      </footer>
    </main>
  );
}
