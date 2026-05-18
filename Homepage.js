export default function PhantomGambitHomepage() {
  const gold = "#D4AF37";

  const navigation = ["Home", "Tournaments", "Leaderboard", "Announcements", "Support"];

  const tournaments = [
    {
      title: "PUBG MOBILE WEEKEND BATTLE",
      prize: "PKR 50,000",
      slots: "64 Teams",
      status: "Live",
    },
    {
      title: "PHANTOM ELITE SERIES",
      prize: "PKR 100,000",
      slots: "32 Teams",
      status: "Upcoming",
    },
    {
      title: "GOLDEN SCRIMS",
      prize: "PKR 20,000",
      slots: "16 Teams",
      status: "Registration Open",
    },
  ];

  const leaderboard = [
    { team: "Shadow Hunters", points: 95, kills: 44 },
    { team: "Deadly Wolves", points: 88, kills: 39 },
    { team: "Team Venom", points: 76, kills: 33 },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-widest text-[#D4AF37]">
            PHANTOM GAMBIT
          </h1>

          <nav className="hidden lg:flex gap-8 text-sm">
            {navigation.map((item, i) => (
              <button key={i} className="hover:text-[#D4AF37] transition">
                {item}
              </button>
            ))}
          </nav>

          <div className="flex gap-3">
            <button className="px-5 py-2 border border-[#D4AF37] rounded-xl hover:bg-[#D4AF37] hover:text-black transition">
              Login
            </button>
            <button className="px-5 py-2 bg-[#D4AF37] text-black rounded-xl font-bold hover:scale-105 transition">
              Register
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/10 to-transparent" />

        <div className="relative max-w-4xl">
          <h2 className="text-sm tracking-[0.4em] text-[#D4AF37] mb-6">
            PHANTOM GAMBIT ESPORTS
          </h2>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            ENTER THE
            <span className="block text-[#D4AF37]">ARENA</span>
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto mb-10">
            Compete in elite PUBG MOBILE tournaments, dominate leaderboards, and build your legacy.
          </p>

          <div className="flex justify-center gap-4">
            <button className="px-8 py-4 bg-[#D4AF37] text-black font-bold rounded-2xl hover:scale-105 transition">
              Join Tournament
            </button>
            <button className="px-8 py-4 border border-[#D4AF37] rounded-2xl hover:bg-[#D4AF37] hover:text-black transition">
              Explore
            </button>
          </div>
        </div>
      </section>

      {/* TOURNAMENTS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-black mb-12 text-center text-[#D4AF37]">
          LIVE TOURNAMENTS
        </h2>

        <div className="space-y-6">
          {tournaments.map((t, i) => (
            <div key={i} className="border border-[#D4AF37]/20 p-6 rounded-2xl bg-zinc-950 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="text-gray-400">Slots: {t.slots}</p>
              </div>

              <div className="text-right">
                <p className="text-[#D4AF37] font-bold">{t.prize}</p>
                <p className="text-sm text-gray-400">{t.status}</p>
              </div>

              <button className="px-6 py-2 bg-[#D4AF37] text-black rounded-xl font-bold">
                Join
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERBOARD */}
      <section className="bg-zinc-950 py-24 px-6">
        <h2 className="text-center text-3xl font-black text-[#D4AF37] mb-10">
          LEADERBOARD
        </h2>

        <div className="max-w-4xl mx-auto border border-[#D4AF37]/20 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-3 bg-[#D4AF37] text-black font-bold p-4">
            <div>Team</div>
            <div>Points</div>
            <div>Kills</div>
          </div>

          {leaderboard.map((l, i) => (
            <div key={i} className="grid grid-cols-3 p-4 border-b border-zinc-800">
              <div>{l.team}</div>
              <div>{l.points}</div>
              <div>{l.kills}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-center text-3xl font-black text-[#D4AF37] mb-12">
          ANNOUNCEMENTS
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map((i) => (
            <div key={i} className="border border-[#D4AF37]/20 p-6 rounded-2xl bg-zinc-950">
              <h3 className="font-bold mb-2">New Tournament Open</h3>
              <p className="text-gray-400 text-sm">Registrations are live for upcoming events.</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#D4AF37]/20 py-10 text-center text-gray-400">
        © 2026 Phantom Gambit
      </footer>

    </div>
  );
}
