import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const LegalLayout = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="min-h-screen bg-brand-bg pt-32 pb-20 px-6">
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-2 text-brand-primary/60 hover:text-brand-primary font-bold mb-12 transition-colors">
        <ChevronLeft className="w-5 h-5" /> Zurück zur Übersicht
      </Link>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[40px] p-8 md:p-12 border border-brand-primary/5 shadow-xl shadow-black/5"
      >
        <h1 className="text-4xl font-serif font-bold text-brand-primary mb-12">{title}</h1>
        <div className="prose prose-slate max-w-none text-brand-primary/70 leading-relaxed space-y-8">
          {children}
        </div>
      </motion.div>
    </div>
  </div>
);

export const Impressum = () => (
  <LegalLayout title="Impressum">
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">Kontaktadresse</h2>
      <p>
        Kathiago<br />
        Tiago Cuira<br />
        Splügenstrasse 11<br />
        8002 Zürich<br />
        Schweiz<br />
        E-Mail: tiago@kathiago.ch<br />
        Webseite: www.kathiago.ch
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">Vertretungsberechtigte Personen</h2>
      <p>
        Tiago Cuira, Inhaber
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">Handelsregistereintrag</h2>
      <p>
        Eingetragener Firmenname: Kathiago<br />
        Handelsregister-Nr: CH-020.4.074.302-6
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">Haftungsausschluss</h2>
      <p>
        Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen. Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen. Alle Angebote sind unverbindlich. Der Autor behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">Haftung für Links</h2>
      <p>
        Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten erfolgen auf eigene Gefahr des Nutzers oder der Nutzerin.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">Urheberrechte</h2>
      <p>
        Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich der Firma Kathiago oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.
      </p>
    </section>
  </LegalLayout>
);

export const Datenschutz = () => (
  <LegalLayout title="Datenschutzerklärung">
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">1. Datenschutz auf einen Blick</h2>
      <p>
        Gestützt auf Artikel 13 der schweizerischen Bundesverfassung und die datenschutzrechtlichen Bestimmungen des Bundes (Datenschutzgesetz, DSG) hat jede Person Anspruch auf Schutz ihrer Privatsphäre sowie auf Schutz vor Missbrauch ihrer persönlichen Daten. Wir halten diese Bestimmungen ein. Persönliche Daten werden streng vertraulich behandelt und weder an Dritte verkauft noch weitergegeben.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">2. Datenerfassung auf unserer Webseite</h2>
      <p>
        Beim Zugriff auf unsere Webseiten werden folgende Daten in Logfiles gespeichert: IP-Adresse, Datum, Uhrzeit, Browser-Anfrage und allg. übertragene Informationen zum Betriebssystem resp. Browser. Diese Nutzungsdaten bilden die Basis für statistische, anonyme Auswertungen, so dass Trends erkennbar sind, anhand derer wir unsere Angebote entsprechend verbessern können.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">3. Cookies</h2>
      <p>
        Diese Website verwendet Cookies. Cookies sind kleine Textdateien, die beim Besuch dieser Website in Ihrem Computer dauerhaft oder temporär gespeichert werden. Zweck der Cookies ist insbesondere die Analyse der Nutzung dieser Website zur statistischen Auswertung sowie für kontinuierliche Verbesserungen. In Ihrem Browser können Sie Cookies in den Einstellungen jederzeit ganz oder teilweise deaktivieren. Bei deaktivierten Cookies stehen Ihnen allenfalls nicht mehr alle Funktionen dieser Website zur Verfügung.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">4. Stripe (Zahlungsabwicklung)</h2>
      <p>
        Wir nutzen den Zahlungsdienstleister Stripe für die Abwicklung von Kreditkartenzahlungen. Die von Ihnen eingegebenen Zahlungsdaten werden direkt an Stripe übermittelt. Wir speichern keine Kreditkartendaten auf unseren eigenen Servern. Die Datenschutzerklärung von Stripe finden Sie unter: https://stripe.com/ch/privacy
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">5. Ihre Rechte</h2>
      <p>
        Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit unter der im Impressum angegebenen Adresse an uns wenden.
      </p>
    </section>
  </LegalLayout>
);

export const AGB = () => (
  <LegalLayout title="Allgemeine Geschäftsbedingungen (AGB)">
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">1. Geltungsbereich</h2>
      <p>
        Für die Nutzung dieser Webseite sowie die Geschäftsbeziehungen zwischen Kathiago und ihren Kunden gelten die nachfolgenden Allgemeinen Geschäftsbedingungen (AGB) in der bei Aufruf der Webseite bzw. bei Warenbestellung aktuell abrufbaren und gültigen Fassung.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">2. Leistungen und Vertragsabschluss</h2>
      <p>
        Kathiago bietet digitale Lernmaterialien (Skripte, Videos, Übungen) zur Vorbereitung auf die VBV-Prüfung an. Die Darstellung der Produkte im Online-Shop stellt kein rechtlich bindendes Angebot, sondern einen unverbindlichen Online-Katalog dar. Durch Anklicken des Buttons "Jetzt bezahlen" gibt der Kunde eine verbindliche Bestellung der im Warenkorb enthaltenen Waren ab.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">3. Preise und Zahlung</h2>
      <p>
        Die Preise verstehen sich in Schweizer Franken (CHF). Die Zahlung erfolgt online via Stripe. Mit der Buchung verpflichtet sich der Kunde zur Zahlung des angegebenen Betrags. Kathiago behält sich das Recht vor, Preise jederzeit zu ändern. Für die Kunden gelten die am Bestelldatum auf der Webseite veröffentlichten Preise.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">4. Lieferung und Zugang</h2>
      <p>
        Der Zugang zu den digitalen Inhalten erfolgt unmittelbar nach erfolgreicher Zahlung per E-Mail oder durch Freischaltung im Kundenbereich. Kathiago übernimmt keine Haftung für Verzögerungen, die durch technische Probleme beim Kunden oder Drittanbietern entstehen.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">5. Rücktritt und Widerruf</h2>
      <p>
        Da es sich um digitale Inhalte handelt, die sofort nach dem Kauf zur Verfügung stehen, erlischt das Widerrufsrecht mit dem Beginn der Ausführung des Vertrags (Download oder Streaming). Eine Rückerstattung bereits gezahlter Beträge ist ausgeschlossen.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">6. Urheberrecht und Nutzung</h2>
      <p>
        Die bereitgestellten Materialien sind urheberrechtlich geschützt. Der Kunde erhält ein einfaches, nicht übertragbares Recht zur Nutzung der Inhalte für den persönlichen Gebrauch. Jede weitergehende Nutzung, insbesondere die Vervielfältigung, Verbreitung oder öffentliche Zugänglichmachung, ist untersagt.
      </p>
    </section>
    <section>
      <h2 className="text-xl font-bold text-brand-primary mb-4">7. Gerichtsstand</h2>
      <p>
        Es gilt ausschliesslich schweizerisches Recht. Gerichtsstand ist Zürich, sofern keine zwingenden gesetzlichen Bestimmungen vorgehen.
      </p>
    </section>
  </LegalLayout>
);
