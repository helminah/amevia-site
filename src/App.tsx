import { motion } from 'framer-motion'
import { ArrowRight, Globe, Palette, TrendingUp, Zap, Mail, Phone, MapPin, ChevronDown, Star, ExternalLink } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
}

function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-cream-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-dark-900/80 backdrop-blur-xl border-b border-gold-800/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center">
              <span className="text-dark-900 font-bold text-xl">Λ</span>
            </div>
            <span className="text-gold-400 font-semibold text-xl tracking-[0.3em]">AMEVIA</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-cream-200 hover:text-gold-400 transition-colors text-sm tracking-wider">SERVICES</a>
            <a href="#portfolio" className="text-cream-200 hover:text-gold-400 transition-colors text-sm tracking-wider">PORTFOLIO</a>
            <a href="#about" className="text-cream-200 hover:text-gold-400 transition-colors text-sm tracking-wider">À PROPOS</a>
            <a href="#contact" className="px-6 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 text-dark-900 rounded-full font-semibold text-sm hover:from-gold-400 hover:to-gold-500 transition-all">
              CONTACT
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-900/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-3xl" />
        
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={stagger}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <motion.div variants={fadeIn} className="mb-6">
            <span className="inline-block px-4 py-1.5 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm tracking-wider">
              AGENCE DE COMMUNICATION DIGITALE
            </span>
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">
              Créer.
            </span>
            <br />
            <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-cream-200 bg-clip-text text-transparent">
              Connecter.
            </span>
            <br />
            <span className="bg-gradient-to-r from-cream-200 via-gold-300 to-gold-400 bg-clip-text text-transparent">
              Marquer les esprits.
            </span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-cream-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Nous transformons votre présence digitale avec des stratégies sur-mesure, 
            des designs premium et la puissance de l'intelligence artificielle.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-dark-900 rounded-full font-semibold text-lg hover:from-gold-400 hover:to-gold-500 transition-all flex items-center gap-2 justify-center">
              Démarrer un projet <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#portfolio" className="px-8 py-4 border border-gold-500/30 text-gold-400 rounded-full font-semibold text-lg hover:bg-gold-500/10 transition-all">
              Voir nos réalisations
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-gold-500/50" />
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.span variants={fadeIn} className="text-gold-500 text-sm tracking-[0.3em] uppercase">Nos Offres</motion.span>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-bold mt-3 bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Packs & Services
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "STARTER",
                price: "150 000",
                priceEur: "230€",
                desc: "Présence Essentielle",
                features: ["Landing page responsive", "Google My Business", "5 posts Instagram + 3 LinkedIn", "Formation 1h"],
                delivery: "5-7 jours",
                icon: <Globe className="w-6 h-6" />,
                popular: false
              },
              {
                name: "PRO",
                price: "350 000",
                priceEur: "535€",
                desc: "Présence Digitale Complète",
                features: ["Site multi-pages (5-8)", "SEO de base", "15 posts/mois", "Email automatisé", "Support 30 jours"],
                delivery: "10-14 jours",
                icon: <TrendingUp className="w-6 h-6" />,
                popular: true
              },
              {
                name: "PREMIUM",
                price: "750 000",
                priceEur: "1 145€",
                desc: "Autorité Digitale",
                features: ["Site complet + blog", "SEO avancé + backlinks", "30 posts/mois", "5 vidéos courtes/mois", "Stratégie IA", "Support prioritaire 90j"],
                delivery: "3 mois min.",
                icon: <Zap className="w-6 h-6" />,
                popular: false
              }
            ].map((pack, i) => (
              <motion.div key={i} variants={fadeIn} className={`relative p-8 rounded-2xl border ${pack.popular ? 'border-gold-500/50 bg-gradient-to-b from-gold-500/10 to-transparent' : 'border-dark-600 bg-dark-800'} hover:border-gold-500/30 transition-all`}>
                {pack.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold-500 text-dark-900 text-xs font-bold rounded-full">
                    POPULAIRE
                  </span>
                )}
                <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-400 mb-4">
                  {pack.icon}
                </div>
                <h3 className="text-gold-400 font-bold text-lg tracking-wider">{pack.name}</h3>
                <p className="text-cream-300 text-sm mb-4">{pack.desc}</p>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-cream-100">{pack.price}</span>
                  <span className="text-cream-300 text-sm ml-1">FCFA</span>
                  <span className="text-cream-300/50 text-xs ml-2">({pack.priceEur})</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {pack.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-cream-200 text-sm">
                      <span className="text-gold-500 mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="text-cream-300/50 text-xs mb-4">Livrable : {pack.delivery}</div>
                <a href="#contact" className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all ${pack.popular ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-dark-900 hover:from-gold-400 hover:to-gold-500' : 'border border-gold-500/30 text-gold-400 hover:bg-gold-500/10'}`}>
                  Choisir ce pack
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* À la carte */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mt-16 p-8 rounded-2xl border border-dark-600 bg-dark-800">
            <h3 className="text-gold-400 font-bold text-lg tracking-wider mb-6">Services à la carte</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: "Audit présence digitale", price: "25 000 FCFA" },
                { name: "Refonte site existant", price: "200 000 FCFA" },
                { name: "Stratégie réseaux sociaux (1 mois)", price: "100 000 FCFA" },
                { name: "Vidéos courtes (batch 10)", price: "75 000 FCFA" },
                { name: "Logo + charte graphique", price: "80 000 FCFA" },
                { name: "Formation IA pour équipe (2h)", price: "50 000 FCFA" },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-dark-700/50 border border-dark-600">
                  <span className="text-cream-200 text-sm">{s.name}</span>
                  <span className="text-gold-400 font-semibold text-sm whitespace-nowrap ml-4">{s.price}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-24 px-6 bg-dark-800/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.span variants={fadeIn} className="text-gold-500 text-sm tracking-[0.3em] uppercase">Portfolio</motion.span>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-bold mt-3 bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Nos Réalisations
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Site Vitrine — Santé & Bien-être",
                desc: "Plateforme médicale avec prise de RDV, blog santé et design premium.",
                tech: ["React", "TypeScript", "Tailwind", "Supabase"],
                color: "from-blue-500/20 to-purple-500/20"
              },
              {
                title: "Site Corporate — Cabinet Médical",
                desc: "Présentation d'un cabinet avec équipe, services et formulaire de contact.",
                tech: ["Next.js", "Framer Motion", "Stripe"],
                color: "from-emerald-500/20 to-teal-500/20"
              },
              {
                title: "E-commerce — Boutique Locale",
                desc: "Boutique en ligne avec paiement mobile money et livraison intégrée.",
                tech: ["React", "Node.js", "Orange Money API"],
                color: "from-orange-500/20 to-red-500/20"
              },
              {
                title: "Site Immobilier — Agence Dakar",
                desc: "Catalogue de biens avec recherche avancée et galerie photos.",
                tech: ["Vue.js", "Strapi", "Mapbox"],
                color: "from-gold-500/20 to-amber-500/20"
              },
              {
                title: "Portfolio — Artiste & Créateur",
                desc: "Site personnel avec galerie, biographie et booking.",
                tech: ["React", "GSAP", "Cloudinary"],
                color: "from-pink-500/20 to-rose-500/20"
              },
              {
                title: "Landing Page — Lancement Produit",
                desc: "Page de vente haute conversion avec countdown et paiement.",
                tech: ["React", "Tailwind", "Stripe"],
                color: "from-violet-500/20 to-indigo-500/20"
              }
            ].map((project, i) => (
              <motion.div key={i} variants={fadeIn} className="group relative overflow-hidden rounded-2xl border border-dark-600 bg-dark-800 hover:border-gold-500/30 transition-all cursor-pointer">
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                  <div className="w-20 h-20 bg-dark-900/50 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Globe className="w-8 h-8 text-cream-200/70" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-cream-100 font-semibold text-lg mb-2 group-hover:text-gold-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-cream-300/70 text-sm mb-4 leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, j) => (
                      <span key={j} className="px-3 py-1 bg-dark-700 text-cream-300/60 rounded-full text-xs">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-5 h-5 text-gold-400" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.p variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center text-cream-300/50 text-sm mt-10">
            Plus de détails et noms de clients disponibles sur demande. Confidentialité respectée.
          </motion.p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeIn}>
              <span className="text-gold-500 text-sm tracking-[0.3em] uppercase">À Propos</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6 bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
                L'Expertise au Service de Votre Vision
              </h2>
              <p className="text-cream-300 leading-relaxed mb-6">
                Amevia est née de la rencontre entre l'expertise médicale et la passion du digital. 
                Fondée par le Dr Helminah Randriamananoro, médecin et stratège digitale, 
                notre agence comprend les défis uniques des professionnels de santé et des entreprises africaines.
              </p>
              <p className="text-cream-300 leading-relaxed mb-8">
                Nous combinons créativité, intelligence artificielle et connaissance du marché local 
                pour créer des solutions digitales qui marquent les esprits et génèrent des résultats.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { num: "55+", label: "Prospects identifiés" },
                  { num: "3", label: "Pays couverts" },
                  { num: "IA", label: "Powered by AI" }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-bold text-gold-400">{stat.num}</div>
                    <div className="text-cream-300/60 text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeIn} className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-gold-500/10 to-dark-700 border border-gold-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-dark-900 font-bold text-5xl">Λ</span>
                  </div>
                  <div className="text-gold-400 font-semibold text-2xl tracking-[0.3em]">AMEVIA</div>
                  <div className="text-cream-300/50 text-sm mt-2 tracking-wider">AGENCE DE COMMUNICATION</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-dark-800/50">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.span variants={fadeIn} className="text-gold-500 text-sm tracking-[0.3em] uppercase">Contact</motion.span>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-bold mt-3 bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Lancons Votre Projet
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeIn} className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/50 border border-dark-600">
                <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center text-gold-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-cream-300/60 text-xs">Email</div>
                  <div className="text-cream-100">contact@amevia.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/50 border border-dark-600">
                <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center text-gold-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-cream-300/60 text-xs">Téléphone</div>
                  <div className="text-cream-100">+221 XX XXX XXXX</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/50 border border-dark-600">
                <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center text-gold-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-cream-300/60 text-xs">Localisation</div>
                  <div className="text-cream-100">Dakar, Sénégal</div>
                </div>
              </div>
            </motion.div>

            <motion.form variants={fadeIn} className="space-y-4">
              <input type="text" placeholder="Votre nom" className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-cream-100 placeholder-cream-300/40 focus:outline-none focus:border-gold-500/50 transition-colors" />
              <input type="email" placeholder="Votre email" className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-cream-100 placeholder-cream-300/40 focus:outline-none focus:border-gold-500/50 transition-colors" />
              <select className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-cream-300/40 focus:outline-none focus:border-gold-500/50 transition-colors">
                <option>Sélectionnez un pack</option>
                <option>Starter — 150 000 FCFA</option>
                <option>Pro — 350 000 FCFA</option>
                <option>Premium — 750 000 FCFA</option>
                <option>Service à la carte</option>
              </select>
              <textarea placeholder="Décrivez votre projet" rows={4} className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-cream-100 placeholder-cream-300/40 focus:outline-none focus:border-gold-500/50 transition-colors resize-none" />
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-dark-900 rounded-xl font-semibold text-lg hover:from-gold-400 hover:to-gold-500 transition-all flex items-center justify-center gap-2">
                Envoyer la demande <ArrowRight className="w-5 h-5" />
              </button>
            </motion.form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-dark-700">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center">
              <span className="text-dark-900 font-bold text-sm">Λ</span>
            </div>
            <span className="text-gold-400 font-semibold tracking-[0.2em] text-sm">AMEVIA</span>
          </div>
          <div className="text-cream-300/40 text-sm">
            © 2026 Amevia LLC — Tous droits réservés
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-cream-300/40 hover:text-gold-400 transition-colors text-sm">LinkedIn</a>
            <a href="#" className="text-cream-300/40 hover:text-gold-400 transition-colors text-sm">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
