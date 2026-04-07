import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, BookOpen, Video, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ModuleDetails = () => {
const modules = [
    {
      id: 'gen',
      name: 'Generelle Fähigkeit (Modul 1)',
      availability: '2 Monate',
      description: 'Das Fundament für jeden Versicherungsvermittler. Dieses Modul vermittelt das unverzichtbare Basiswissen über den Schweizer Versicherungsmarkt, die rechtlichen Rahmenbedingungen und das System der sozialen Sicherheit.',
      topics: [
        'Grundlagen der Versicherung (Risikomanagement, Solidaritätsprinzip)',
        'Rechtliche Rahmenbedingungen (VVG - Versicherungsvertragsgesetz, ATSG)',
        'Das 3-Säulen-Konzept der Schweiz im Detail',
        'Sozialversicherungen: AHV, IV, EO, ALV, Ergänzungsleistungen',
        'Berufliche Vorsorge (BVG) und Unfallversicherung (UVG)',
        'Aufsichtsrecht und Vermittlerregulierung'
      ],
      content: [
        'Umfangreiche Skripte zum Selbststudium (PDF)',
        'Interaktive Video-Lektionen zu den 3 Säulen',
        'Zusammenfassungen der wichtigsten VVG-Artikel',
        'Prüfungssimulationen mit offiziellen Fragestellungen'
      ]
    },
    {
      id: 'kk',
      name: 'Krankenkassen (Modul 2)',
      availability: '2 Monate',
      description: 'Ein hochrelevantes Modul, das dich zum Experten für die Krankenversicherung in der Schweiz macht. Du lernst den Unterschied zwischen der obligatorischen Grundversicherung und den vielfältigen Zusatzversicherungen.',
      topics: [
        'Krankenversicherungsgesetz (KVG) vs. Versicherungsvertragsgesetz (VVG)',
        'Das Obligatorium und die Freizügigkeit',
        'Leistungskatalog, Franchise und Selbstbehalt',
        'Zusatzversicherungen: Ambulante Deckungen, Spitalzusatz (Halbprivat/Privat)',
        'Taggeldversicherungen nach KVG und VVG',
        'Beratungsprozess und Bedarfsanalyse im Bereich Krankenpflege'
      ],
      content: [
        'Detaillierte Vergleichstabellen der Versicherungsmodelle',
        'Video-Tutorials zur korrekten Bedarfsermittlung',
        'Skripte zu den rechtlichen Besonderheiten im KVG',
        'Fallbeispiele aus der Beratungspraxis'
      ]
    },
    {
      id: 'nl',
      name: 'Nicht-Leben (Modul 3)',
      availability: '2 Monate',
      description: 'Sicherheit für Hab und Gut. In diesem Modul tauchst du tief in die Welt der Sach-, Haftpflicht- und Fahrzeugversicherungen ein – essenziell für die Rundum-Beratung von Privatpersonen.',
      topics: [
        'Hausrat-, Gebäude- und Wertsachenversicherung',
        'Privathaftpflicht- und Gebäudehaftpflichtversicherung',
        'Motorfahrzeugversicherung: Haftpflicht, Teilkasko, Vollkasko',
        'Rechtsschutzversicherung (Privat, Verkehr, Immobilien)',
        'Reiseversicherung und Assistance-Leistungen',
        'Grundlagen der Schadenabwicklung und Deckungsprüfung'
      ],
      content: [
        'Anschauliche Videos zur Schadenpraxis',
        'Strukturierte Skripte zu den AVB (Allgemeine Versicherungsbedingungen)',
        'Checklisten für die Risikoanalyse bei Privatkunden',
        'Übungsaufgaben zu komplexen Haftpflichtfällen'
      ]
    },
    {
      id: 'l',
      name: 'Leben (Modul 4)',
      availability: '2 Monate',
      description: 'Vorsorge ist Vertrauenssache. Lerne, wie du Kunden hilfst, ihre Vorsorgelücken zu schliessen und sich sowie ihre Angehörigen für die Zukunft finanziell abzusichern.',
      topics: [
        'Säule 3a (Gebundene Vorsorge) und Säule 3b (Freie Vorsorge)',
        'Risiko-Lebensversicherungen (Todesfall, Erwerbsunfähigkeit)',
        'Spar- und Anlageprodukte (Gemischte Lebensversicherung, Fondsgebunden)',
        'Rentenversicherungen und Leibrenten',
        'Steuerliche Aspekte der privaten Vorsorge',
        'Erbrechtliche Grundlagen im Zusammenhang mit Versicherungen'
      ],
      content: [
        'Erklärvideos zur Steueroptimierung via 3. Säule',
        'Berechnungstools für Vorsorgeanalysen',
        'Umfassende Skripte zu den verschiedenen Lebensversicherungsprodukten',
        'Prüfungstraining für den Bereich Vorsorge'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-bg pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-brand-primary/60 hover:text-brand-primary font-bold mb-12 transition-colors">
          <ChevronLeft className="w-5 h-5" /> Zurück zur Übersicht
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-primary/40 mb-6">
            Seit 2020 • VBV Experten-Vorbereitung
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-primary mb-6">Das VBV Programm im Detail</h1>
          <p className="text-xl text-brand-primary/60 leading-relaxed">
            Unsere Vorbereitung ist exakt auf die Anforderungen der offiziellen VBV-Prüfung abgestimmt. 
            Jedes Modul bietet dir eine Kombination aus Theorie, Praxis und digitalen Lernmedien.
          </p>
        </motion.div>

        <div className="space-y-12">
          {modules.map((m, i) => (
            <motion.section
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[40px] p-8 md:p-12 border border-brand-primary/5 shadow-xl shadow-black/5"
            >
              <div className="flex flex-col md:flex-row gap-12">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-primary/40 mb-6">
                    Modul {i + 1} • {m.availability} Zugriff
                  </div>
                  <h2 className="text-3xl font-bold text-brand-primary mb-4">{m.name}</h2>
                  <p className="text-brand-primary/60 mb-8 leading-relaxed">{m.description}</p>
                  
                  <h3 className="text-sm font-bold uppercase tracking-widest text-brand-primary/40 mb-4">Themenschwerpunkte</h3>
                  <ul className="space-y-3">
                    {m.topics.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-brand-primary/80 font-medium">
                        <CheckCircle className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:w-72 space-y-6">
                  <div className="p-6 bg-brand-bg rounded-3xl border border-brand-primary/5">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 mb-6">Lernmaterialien</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm font-bold text-brand-primary">
                        <FileText className="w-5 h-5 text-brand-primary/40" /> Skripte (PDF)
                      </div>
                      <div className="flex items-center gap-3 text-sm font-bold text-brand-primary">
                        <Video className="w-5 h-5 text-brand-primary/40" /> Erklärvideos
                      </div>
                      <div className="flex items-center gap-3 text-sm font-bold text-brand-primary">
                        <BookOpen className="w-5 h-5 text-brand-primary/40" /> Übungsfragen
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {m.content.map((c, idx) => (
                      <div key={idx} className="text-xs text-brand-primary/50 flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-brand-accent" /> {c}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        <div className="mt-20 p-12 bg-brand-primary rounded-[40px] text-white text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Bereit für den Karrierestart?</h2>
            <p className="text-white/70 mb-10 max-w-xl mx-auto">
              Wähle jetzt deine Module (2 Monate Zugriff) oder das Komplettpaket (6 Monate Zugriff) und starte noch heute mit der Vorbereitung auf deine VBV-Zertifizierung.
            </p>
            <Link 
              to="/#module" 
              className="inline-flex items-center gap-2 bg-brand-accent text-brand-primary px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all active:scale-95"
            >
              Jetzt Module wählen <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetails;
