import React from 'react';
import { ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../seo/Seo';
import { breadcrumbSchema, ORG_ID, WEBSITE_ID } from '../seo/schema';
import { SITE_URL } from '../seo/site';

const PROFILE_URL = 'https://independent.academia.edu/zaziekanwartorge';
const PATH = '/publications/zazie-kanwar-torge';

interface Paper {
  title: string;
  publisher?: string;
  pages: string;
  topics: string[];
  abstract: string;
  url: string;
  pdf: string;
}

const PAPERS: Paper[] = [
  {
    title: 'Blood, Soil and Sound: Eco-Fascism, Esoteric Traditions and the Neofolk Scene',
    pages: '20 pages',
    topics: ['Neofolk', 'Eco-fascism', 'Western esotericism', 'Content moderation'],
    abstract: 'How do far-right ecological ideologies, Western esoteric currents, and post-industrial folk music scenes intersect, and where do scholarly and practical boundaries lie between genuine ideological extremism and benign aesthetic exploration? This monograph develops a critical, evidence-weighted framework for analyzing the nexus of eco-fascism, esoteric nationalism, and the neofolk and adjacent dark-folk musical ecosystems. Tracing historical lineages from nineteenth-century German Romanticism, Völkisch nature mysticism, Ariosophy, and Nazi-era Blut und Boden conservationism through postwar Traditionalism, the European Nouvelle Droite, and 1980s post-industrial music, the study evaluates how mythic nostalgia and “strategic ambiguity” (apoliteia) operate as metapolitical vectors. Crucially, the analysis distinguishes empirically among (a) projects and networks with documented far-right organizational or publishing ties, (b) contested projects characterized by transgressive Nazi-era iconography alongside explicit political denials, (c) explicitly anti-fascist and universalist folk initiatives, and (d) the wider apolitical genre. Examining post-2019 digital ecofascism and green accelerationism across short-video platforms, curated streaming playlists, and encrypted channels, we model how metadata co-occurrence creates algorithmic bridge exposure without requiring explicit ideological intent by cultural producers. We propose four formal analytical heuristics (an Evidentiary Disambiguation Score, a Recommendation Bridge Exposure model, Weighted Bridge Centrality, and a Source-Weighted Confidence Index) paired with an operational “Ambiguity Audit” and moderation decision tree. By grounding attribution in verifiable organizational, financial, and discursive evidence rather than runes or folk instrumentation alone, the framework equips scholars, venues, and platforms to counter extremist infiltration while safeguarding artistic freedom and preventing moral panic.',
    url: 'https://www.academia.edu/184087917/Blood_Soil_and_Sound_Eco_Fascism_Esoteric_Traditions_and_the_Neofolk_Scene',
    pdf: 'https://www.academia.edu/attachments/136322581/download_file?s=profile'
  },
  {
    title: 'Endless Ascent: Shepard Tones, Autonomic Arousal and the Acoustics of Psychological Horror',
    pages: '13 pages',
    topics: ['Psychoacoustics', 'Shepard tones', 'Horror sound design', 'Autonomic response'],
    abstract: 'Background: Auditory paradoxes, such as Shepard and Risset tones, create the illusion of infinitely ascending or descending pitch height while pitch chroma remains stationary. Although extensively studied as visual-analogue perceptual illusions, their physiological impact and systemic utility in film scoring and psychological horror sound design remain incompletely specified. Aim: This paper provides an interdisciplinary synthesis and empirical proposal examining how continuous auditory paradoxes trigger autonomic nervous system (ANS) arousal, prediction error, and sustained psychological tension. Approach: We review the neuroanatomical auditory pathway (from cochlear mechano-transduction to the subcortical amygdalar “low road”) and map spectral structures to autonomic biomarkers (heart-rate variability, electrodermal activity, startle reflex). We critically evaluate acoustic myths (e.g., 19 Hz infrasound, 432 Hz tuning, brown note) alongside established phenomena such as acoustic roughness, amplitude modulation, and nonlinear vocal chaos. Findings: We formulate a predictive-processing model demonstrating how Risset glissandi exploit Huron’s ITPRA (Imagination, Tension, Prediction, Reaction, Appraisal) framework by systematically withholding pitch resolution, maintaining the central nervous system in a state of unfulfilled expectation. Implications: A rigorous Latin-square experimental protocol is proposed to parameterize envelope bandwidth, glissando rate, and partial density. Illustrative simulation curves demonstrate anticipated autonomic trajectories, establishing clear metrics for psychoacoustic horror design, clinical sound sensitivity research, and auditory neuroergonomics.',
    url: 'https://www.academia.edu/184070864/Endless_Ascent_Shepard_Tones_Autonomic_Arousal_and_the_Acoustics_of_Psychological_Horror',
    pdf: 'https://www.academia.edu/attachments/136314904/download_file?s=profile'
  },
  {
    title: 'Trust, Access and Deception: Social Engineering Across the Music Industry',
    pages: '17 pages',
    topics: ['Social engineering', 'Music industry security', 'Cybersecurity', 'AI voice fraud'],
    abstract: 'The global music industry—generating $31.7 billion in recorded revenues in 2025 alongside a vast live-touring economy—operates on speed, informal reputation, and distributed freelance networks. These structural qualities create an unusually permissive surface for social engineering: the deliberate manipulation of human actors into disclosing confidential assets, granting access, or redirecting funds. Combining security-studies threat modeling with media-industry institutional analysis, this paper maps thirteen stakeholder groups across the recorded-music, live-event, and fan-commerce ecosystems and evaluates seven categories of publicly documented incidents spanning 2014 to 2026: pre-release master theft, concert ticket resale scams, artificial-intelligence (AI) streaming fraud, business email compromise (BEC), booking-deposit impersonation, voice-cloned deepfake tracks, and parasocial fan fraud. Grounded in federal prosecution dockets, FBI Internet Crime Complaint Center (IC3) and Federal Trade Commission (FTC) telemetry, UK banking records, and regulatory audits, the analysis finds that attackers disproportionately exploit transitional trust handoffs—particularly around artist managers, independent promoters, and digital distributor onboarding—and intensify operations around tour on-sales and release cycles. We conclude with a role-stratified defense architecture emphasizing out-of-band payment verification, phishing-resistant authentication, forensic audio watermarking, distributor verification, and voice-clone challenge protocols designed to preserve creative velocity while closing informal trust gaps.',
    url: 'https://www.academia.edu/182571723/Trust_Access_and_Deception_Social_Engineering_Across_the_Music_Industry',
    pdf: 'https://www.academia.edu/attachments/136062468/download_file?s=profile'
  },
  {
    title: 'Data Poisoning and Adversarial Audio Attacks on Machine Learning Systems: Threat Models, Mechanisms, and Defenses',
    pages: '16 pages',
    topics: ['Adversarial machine learning', 'Data poisoning', 'Audio security', 'Model defense'],
    abstract: 'Modern machine learning (ML) deployments rely simultaneously on massive, untrusted data pipelines and continuous physical-world sensor interfaces, creating a dual attack surface that spans both training-time integrity and inference-time reliability. This paper presents a unified, mathematically grounded survey of two high-impact threat classes: data poisoning (including label flipping, clean-label feature collisions, backdoor trojans, bilevel gradient matching, and web-scale large language model and preference-alignment poisoning) and adversarial audio attacks (including white-box speech recognition optimization, psychoacoustically masked perturbations, over-the-air physical playback, ultrasonic intermodulation commands, universal perturbations, voice spoofing, and acoustic backdoors). We formalize both domains within a shared threat-model taxonomy spanning attacker goals, knowledge, capabilities, and operational stealth constraints. We then systematically evaluate ten defense families—ranging from spectral signatures, activation clustering, and differential privacy to adversarial training, randomized smoothing, audio liveness verification, and cryptographic model provenance—mapping their coverage and adaptive bypass limits.',
    url: 'https://www.academia.edu/182563866/Data_Poisoning_and_Adversarial_Audio_Attacks_on_Machine_Learning_Systems_Threat_Models_Mechanisms_and_Defenses',
    pdf: 'https://www.academia.edu/attachments/136057891/download_file?s=profile'
  },
  {
    title: 'Poison in the Well: Adversarial Audio, Machine Listening, and the Psychoacoustics of Refusal',
    publisher: 'Church of Malware · 2025',
    pages: '11 pages',
    topics: ['Adversarial audio', 'Machine listening', 'Creative labor', 'Digital autonomy'],
    abstract: 'What does it mean to produce an artifact that remains legible to humans while resisting the machines trained to consume it? Published as an independent field report through the Church of Malware, this text investigates adversarial audio, unlearnable music, and data poisoning through the intersecting traditions of cypherpunk thought, hacker culture, underground music, and DIY technological resistance. Drawing on psychoacoustic masking, adversarial machine learning, and artist-developed countermeasures such as HarmonyCloak, Glaze, and Nightshade, the report examines the perceptual asymmetry between human listening and computational recognition as a site of intervention. It situates these technologies within a longer genealogy of encryption, anti-surveillance practices, tactical obfuscation, copyleft, and decentralized cultural production. Rather than proposing an impermeable defense against machine learning, the report understands adversarial perturbation as a form of tactical friction: a means of reclaiming informational autonomy and contesting the unilateral extraction of creative labor. Particular attention is given to the distinction between reciprocal underground sharing cultures and industrial-scale data appropriation, alongside the technical limitations and evolving countermeasures of adversarial protection. Combining technical literature, schematic code, cultural criticism, and practitioner fieldnotes, the report develops a conceptual framework of selective legibility and the psychoacoustics of refusal. It approaches the sound file not merely as an aesthetic object, but as a contested informational territory whose accessibility need not imply unconditional computational consent. Written in the tradition of independent hacker zines and open knowledge exchange, this publication treats technical literacy as a practice of autonomy rather than institutional privilege.',
    url: 'https://www.academia.edu/182562949/Poison_in_the_Well_Adversarial_Audio_Machine_Listening_and_the_Psychoacoustics_of_Refusal',
    pdf: 'https://www.academia.edu/attachments/136057357/download_file?s=profile'
  }
];

const CRUMBS = [
  { name: 'ZIAA', path: '/' },
  { name: 'Publications', path: PATH }
];

const authorSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/founder#person`,
  name: 'Zazie Kanwar-Torge',
  url: `${SITE_URL}/founder`,
  sameAs: [PROFILE_URL],
  subjectOf: PAPERS.map((paper) => ({
    '@type': 'ScholarlyArticle',
    name: paper.title,
    url: paper.url,
    identifier: paper.url,
    author: { '@type': 'Person', name: 'Zazie Kanwar-Torge', sameAs: PROFILE_URL },
    description: paper.abstract,
    ...(paper.publisher ? { publisher: { '@type': 'Organization', name: 'Church of Malware' }, datePublished: '2025' } : {})
  }))
};

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}${PATH}#collection`,
  url: `${SITE_URL}${PATH}`,
  name: 'Academic Papers by Zazie Kanwar-Torge',
  description: 'A five-paper index of research by Zazie Kanwar-Torge with abstracts, topic labels, and links to the author-hosted full text and PDFs.',
  isPartOf: { '@id': WEBSITE_ID },
  publisher: { '@id': ORG_ID },
  about: { '@id': `${SITE_URL}/founder#person` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: PAPERS.length,
    itemListElement: PAPERS.map((paper, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: { '@type': 'ScholarlyArticle', name: paper.title, url: paper.url, author: { '@id': `${SITE_URL}/founder#person` } }
    }))
  }
};

export const AuthorPublications: React.FC = () => (
  <div className="space-y-6 font-serif">
    <Seo
      title="Academic Papers by Zazie Kanwar-Torge"
      description="Explore five academic papers by Zazie Kanwar-Torge on adversarial audio, machine learning security, psychoacoustics, music-industry fraud, and neofolk. Read abstracts and access full texts on Academia.edu."
      path={PATH}
      type="profile"
      keywords={[
        'Zazie Kanwar-Torge papers', 'Zazie Kanwar-Torge academic papers', 'Zazie Kanwar-Torge research',
        'adversarial audio', 'machine learning security', 'psychoacoustics', 'music industry cybersecurity', 'neofolk research'
      ]}
      jsonLd={[breadcrumbSchema(CRUMBS), authorSchema, pageSchema]}
    />

    <header className="relative overflow-hidden rounded-xl border border-[#3c3320] bg-gradient-to-br from-[#100e09] via-[#070a10] to-[#05080f] p-6 md:p-9 shadow-xl">
      <div className="absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,rgba(197,160,89,0.13),transparent_70%)]" aria-hidden="true" />
      <div className="relative space-y-4">
        <Breadcrumbs crumbs={CRUMBS} />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div className="max-w-4xl">
            <span className="archival-stamp text-[9.5px]">AUTHOR PUBLICATIONS · OPEN RESEARCH</span>
            <h1 className="mt-3 text-2xl md:text-4xl font-bold tracking-tight text-white">Academic Papers by Zazie Kanwar-Torge</h1>
            <p className="mt-3 max-w-3xl text-sm md:text-base leading-relaxed text-zinc-300">
              A browsable index of five papers by independent researcher, electroacoustic composer, sound artist, and open-source developer Zazie Kanwar-Torge. Read each abstract here, then follow the source links for the full paper and author-hosted PDF.
            </p>
          </div>
          <a href={PROFILE_URL} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-[#8c6d31] bg-[#171309] px-4 py-3 text-xs font-bold text-[#efd08d] hover:bg-[#241d0d]">
            Academia.edu author profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-zinc-300" aria-label="Research themes">
          {['Adversarial audio', 'Machine learning security', 'Psychoacoustics', 'Music industry', 'Digital culture'].map((topic) => (
            <span key={topic} className="rounded-full border border-[#263347] bg-[#070b12] px-3 py-1.5">{topic}</span>
          ))}
        </div>
      </div>
    </header>

    <section aria-labelledby="publication-list" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#1b2636] pb-3">
        <div>
          <h2 id="publication-list" className="text-lg font-bold text-white">Research papers and abstracts</h2>
          <p className="mt-1 text-xs text-zinc-400">Five works currently listed on the author’s Academia.edu profile · newest additions first</p>
        </div>
        <span className="font-mono text-[11px] text-[#dfb76c]">{PAPERS.length} PAPERS</span>
      </div>
      <ol className="space-y-4">
        {PAPERS.map((paper, index) => (
          <li key={paper.title}>
            <article id={`paper-${index + 1}`} className="scroll-mt-32 rounded-xl border border-[#213045] bg-[#05080f] p-5 md:p-7 shadow-lg">
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#665126] bg-[#151108] font-mono text-xs font-bold text-[#dfb76c]">{String(index + 1).padStart(2, '0')}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base md:text-xl font-bold leading-snug text-white">{paper.title}</h3>
                    <p className="mt-1 text-xs text-zinc-400">Zazie Kanwar-Torge{paper.publisher ? ` · ${paper.publisher}` : ''} · {paper.pages}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 pl-11" aria-label="Paper topics">
                  {paper.topics.map((topic) => <span key={topic} className="rounded border border-[#283548] bg-[#09111b] px-2 py-1 text-[10px] font-mono text-cyan-200">{topic}</span>)}
                </div>
                <div className="pl-0 md:pl-11">
                  <h4 className="mb-2 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#dfb76c]">Abstract</h4>
                  <p className="text-sm leading-7 text-zinc-300">{paper.abstract}</p>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-[#1b2636] pt-4 md:ml-11">
                  <a href={paper.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#dfb76c] px-3.5 py-2.5 text-xs font-bold text-[#090909] hover:bg-[#efd08d]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" /> Read paper on Academia.edu <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a href={paper.pdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-[#30415a] bg-[#09121d] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 hover:border-cyan-700 hover:text-white">
                    <FileText className="h-4 w-4 text-cyan-300" aria-hidden="true" /> Author-hosted PDF <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>

    <aside className="rounded-lg border border-[#1b2636] bg-[#05080f] p-4 text-xs leading-relaxed text-zinc-400">
      <p><strong className="text-zinc-200">Access and attribution.</strong> This ZIAA index reproduces titles and abstracts to make the works discoverable. Full text and PDFs remain hosted by Academia.edu; availability, download terms, publication dates, and version details are controlled by the author’s source pages. The listing does not imply peer review or institutional publication by ZIAA.</p>
    </aside>
  </div>
);

export default AuthorPublications;
