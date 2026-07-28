"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Flower2, Leaf, ShieldCheck } from "lucide-react";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

function Bee({ className, delay = 0 }: { className: string; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      className={className}
      viewBox="0 0 120 90"
      aria-hidden="true"
      animate={
        reduceMotion
          ? undefined
          : { x: [0, 14, -5, 0], y: [0, -11, 7, 0], rotate: [-3, 5, -4, -3] }
      }
      transition={{ duration: 5.5, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <g stroke="#20160d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="42" cy="28" rx="25" ry="16" fill="#fff8de" opacity=".88" transform="rotate(-20 42 28)" />
        <ellipse cx="78" cy="27" rx="25" ry="16" fill="#fff8de" opacity=".88" transform="rotate(20 78 27)" />
        <ellipse cx="60" cy="53" rx="28" ry="22" fill="#f9ad16" />
        <path d="M38 44c12 8 32 11 45 2M37 59c12 8 30 10 44 3" fill="none" />
        <path d="M89 54l15-3-11 10" fill="#20160d" />
        <circle cx="47" cy="49" r="2.8" fill="#20160d" stroke="none" />
      </g>
    </motion.svg>
  );
}

function HoneyJar() {
  return (
    <svg className="honey-jar" viewBox="0 0 420 520" role="img" aria-label="Pote de mel artesanal Alma Dourada">
      <defs>
        <linearGradient id="honey" x1="0" x2="1">
          <stop offset="0" stopColor="#d87400" />
          <stop offset=".45" stopColor="#ffba16" />
          <stop offset=".72" stopColor="#e58a00" />
          <stop offset="1" stopColor="#a54d00" />
        </linearGradient>
        <linearGradient id="glass" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".18" stopColor="#fff" stopOpacity=".04" />
          <stop offset=".8" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity=".34" />
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="26" stdDeviation="19" floodColor="#201000" floodOpacity=".35" />
        </filter>
      </defs>
      <ellipse cx="210" cy="475" rx="122" ry="22" fill="#2b1605" opacity=".22" />
      <g filter="url(#shadow)">
        <path d="M106 112h208v58c25 20 37 50 37 90v143c0 48-32 76-79 76H148c-47 0-79-28-79-76V260c0-40 12-70 37-90z" fill="url(#honey)" stroke="#4b290d" strokeWidth="7" />
        <path d="M106 112h208v58c25 20 37 50 37 90v143c0 48-32 76-79 76H148c-47 0-79-28-79-76V260c0-40 12-70 37-90z" fill="url(#glass)" />
        <rect x="95" y="75" width="230" height="66" rx="18" fill="#332014" stroke="#17100a" strokeWidth="7" />
        <path d="M112 89h196M112 106h196M112 123h196" stroke="#735338" strokeWidth="5" />
        <path d="M91 270c63 13 172 13 238 0v133c0 35-21 53-58 53H150c-38 0-59-18-59-53z" fill="#f4dfad" stroke="#4b290d" strokeWidth="6" />
        <path d="M91 270c22 5 47 8 73 10v28c0 12 8 20 19 20s20-8 20-20v-25c10 0 20 0 30-1v48c0 12 8 20 19 20s20-8 20-20v-52c21-2 40-5 57-8" fill="#ffc018" stroke="#4b290d" strokeWidth="5" strokeLinejoin="round" />
        <g transform="translate(210 371)">
          <path d="M0-51 44-26v52L0 51l-44-25v-52z" fill="#f7b718" stroke="#26180d" strokeWidth="5" />
          <path d="m-17 8 15 15 25-33" fill="none" stroke="#26180d" strokeWidth="7" strokeLinecap="round" />
        </g>
        <text x="210" y="438" textAnchor="middle" fill="#26180d" fontSize="19" fontWeight="800" letterSpacing="4">ALMA DOURADA</text>
        <path d="M106 190c-13 20-18 50-18 91v103" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="12" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function BeeHome() {
  const flightRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: flightProgress } = useScroll({
    target: flightRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const jarY = useTransform(scrollYProgress, [0, 1], [70, -80]);
  const jarRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 2, 7]);
  const haloScale = useTransform(scrollYProgress, [0.1, 0.65], [0.75, 1.25]);
  const flightX = useTransform(flightProgress, [0, 1], ["-22vw", "112vw"]);
  const flightY = useTransform(flightProgress, [0, 0.45, 1], ["18vh", "-5vh", "13vh"]);
  const flightRotate = useTransform(flightProgress, [0, 0.5, 1], [-8, 4, -5]);
  const hiveScale = useTransform(flightProgress, [0, 1], [1.04, 1.2]);
  const hiveY = useTransform(flightProgress, [0, 1], ["0%", "-5%"]);

  return (
    <main className="bee-site">
      <section className="bee-hero">
        <div className="hero-grain" />
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <p className="eyebrow">Mel artesanal · safra 2026</p>
          <h1>
            DO CAMPO
            <span>PARA A ALMA.</span>
          </h1>
          <p className="hero-description">
            Mel de verdade, colhido no tempo certo e cheio da vida que começa em cada flor.
          </p>
          <Link className="honey-button" href="#sabores">
            Descobrir a colmeia <ArrowUpRight size={17} />
          </Link>
        </motion.div>

        <motion.div
          className="hero-sun"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease }}
        />
        <div className="hive-stack" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((item) => (
            <motion.div
              className={`hive-cell hive-cell-${item}`}
              key={item}
              initial={{ opacity: 0, scale: 0.65, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.18 + item * 0.09, ease }}
            />
          ))}
        </div>
        <Bee className="bee bee-one" />
        <Bee className="bee bee-two" delay={0.8} />

        <motion.a
          className="scroll-cue"
          href="#historia"
          animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          aria-label="Rolar para conhecer"
        >
          <span>Role para sentir</span>
          <ArrowDown size={20} />
        </motion.a>
      </section>

      <section className="hive-flight" ref={flightRef} aria-label="Voo pelo interior da colmeia">
        <div className="flight-sticky">
          <motion.div
            className="flight-background"
            style={reduceMotion ? undefined : { scale: hiveScale, y: hiveY }}
          />
          <div className="flight-shade" />
          <motion.div
            className="flight-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="eyebrow">Entre na colmeia</p>
            <h2>O MEL<br />COMEÇA AQUI.</h2>
          </motion.div>
          <motion.div
            className="flying-bee-wrap"
            style={
              reduceMotion
                ? { left: "45%", top: "45%" }
                : { x: flightX, y: flightY, rotate: flightRotate }
            }
          >
            <Bee className="bee cinematic-bee" />
            <span className="bee-motion-trail" />
          </motion.div>
          <div className="flight-caption">
            <span>02</span>
            <p>Um voo, milhares de flores e uma cidade inteira trabalhando em harmonia.</p>
          </div>
        </div>
      </section>

      <section className="honey-story" id="historia" ref={storyRef}>
        <div className="story-orbit" />
        <motion.div className="story-halo" style={reduceMotion ? undefined : { scale: haloScale }} />
        <div className="story-copy">
          <p className="eyebrow">Dentro de cada pote</p>
          <h2>
            UM MUNDO
            <span>INTEIRO FLORESCE.</span>
          </h2>
          <p>
            Nossas abelhas percorrem pomares e campos nativos. Nós só acompanhamos o ritmo:
            sem atalhos, sem excessos, sem tirar da colmeia mais do que ela pode oferecer.
          </p>
          <div className="story-note">
            <span>01</span>
            <p>Origem rastreável e manejo que protege cada rainha, flor e voo.</p>
          </div>
        </div>
        <motion.div
          className="jar-stage"
          style={reduceMotion ? undefined : { y: jarY, rotate: jarRotate }}
        >
          <HoneyJar />
          <Bee className="bee jar-bee" delay={1.1} />
        </motion.div>
      </section>

      <section className="flavor-section" id="sabores">
        <div className="flavor-heading">
          <p className="eyebrow">Escolha sua florada</p>
          <h2>SABORES COM <span>ENDEREÇO.</span></h2>
        </div>
        <div className="flavor-grid">
          {[
            { number: "01", title: "Silvestre", note: "Intenso e aromático", className: "wild" },
            { number: "02", title: "Laranjeira", note: "Cítrico e delicado", className: "orange" },
            { number: "03", title: "Cipó-uva", note: "Macio e floral", className: "vine" },
          ].map((flavor, index) => (
            <motion.article
              className={`flavor-card ${flavor.className}`}
              key={flavor.title}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.1, ease }}
            >
              <span className="flavor-number">{flavor.number}</span>
              <div className="mini-comb" aria-hidden="true" />
              <div>
                <h3>{flavor.title}</h3>
                <p>{flavor.note}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </motion.article>
          ))}
        </div>
      </section>

      <section className="values-section">
        <div className="value-intro">
          <Flower2 />
          <h2>FEITO POR MUITAS. CUIDADO POR NÓS.</h2>
        </div>
        <div className="values-list">
          <div><Leaf /><span>100% puro</span><p>Nada além de mel.</p></div>
          <div><ShieldCheck /><span>Origem segura</span><p>Do apiário ao pote.</p></div>
          <div><Flower2 /><span>Campo vivo</span><p>Polinização protegida.</p></div>
        </div>
      </section>

      <section className="final-cta">
        <Bee className="bee final-bee" delay={0.4} />
        <p className="eyebrow">A colmeia está aberta</p>
        <h2>LEVE UM POUCO<br />DE SOL COM VOCÊ.</h2>
        <Link className="honey-button light" href="/contatos">
          Quero meu mel <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  );
}
