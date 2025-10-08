import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Calendar } from '@/components/ui/calendar.jsx'
import { Settings, Globe, Image as ImageIcon, Briefcase, MessageSquare, Gift, Save, Eye, Plus, Trash2, Edit, Facebook, Instagram, Mail, Phone, MapPin, Calendar as CalendarIcon, Clock, User, ArrowRight, Menu, X } from 'lucide-react'
import './App.css'
import concreteWork from './assets/concrete-work.jpg'
import steelReinforcement from './assets/steel-reinforcement.jpg'
import tunnelConstruction from './assets/tunnel-construction.jpg'
import commercialConcrete from './assets/commercial-concrete.jpg'
import rebarWork from './assets/rebar-work.jpg'
import tunnelEquipment from './assets/tunnel-equipment.jpg'

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false)
  const [currentLang, setCurrentLang] = useState('de')
  const [adminPassword, setAdminPassword] = useState('')
  const [showPasswordDialog, setShowPasswordDialog] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [showBookingDialog, setShowBookingDialog] = useState(false)
  const [showContactDialog, setShowContactDialog] = useState(false)

  // البيانات الافتراضية للموقع
  const [siteData, setSiteData] = useState(() => {
    const saved = localStorage.getItem('alsBauSiteData')
    if (saved) {
      return JSON.parse(saved)
    }
    return {
      companyName: {
        ar: 'ALS.Bau',
        de: 'ALS.Bau',
        en: 'ALS.Bau',
        fr: 'ALS.Bau',
        it: 'ALS.Bau'
      },
      ownerName: {
        ar: 'Inh abdullah',
        de: 'Inh abdullah',
        en: 'Inh abdullah',
        fr: 'Inh abdullah',
        it: 'Inh abdullah'
      },
      tagline: {
        ar: 'شريكك الموثوق في البناء',
        de: 'Ihr Vertrauenswerter Baupartner',
        en: 'Your Trusted Construction Partner',
        fr: 'Votre Partenaire de Construction de Confiance',
        it: 'Il Vostro Partner di Costruzione di Fiducia'
      },
      aboutTitle: {
        ar: 'من نحن',
        de: 'Über Uns',
        en: 'About Us',
        fr: 'À Propos',
        it: 'Chi Siamo'
      },
      aboutDescription: {
        ar: 'نحن شركة بناء متخصصة تقدم خدمات عالية الجودة في جميع جوانب البناء والترميم. من الحجر والحديد إلى الخشب والحدائق، نحن نقدم حلولاً شاملة ومبتكرة لمشاريعك.',
        de: 'Wir sind ein spezialisiertes Bauunternehmen, das hochwertige Dienstleistungen in allen Aspekten des Baus und der Renovierung bietet. Von Stein und Eisen bis Holz und Gärten bieten wir umfassende und innovative Lösungen für Ihre Projekte.',
        en: 'We are a specialized construction company providing high-quality services in all aspects of construction and renovation. From stone and iron to wood and gardens, we offer comprehensive and innovative solutions for your projects.',
        fr: 'Nous sommes une entreprise de construction spécialisée offrant des services de haute qualité dans tous les aspects de la construction et de la rénovation. De la pierre et du fer au bois et aux jardins, nous offrons des solutions complètes et innovantes pour vos projets.',
        it: 'Siamo un\'azienda di costruzioni specializzata che offre servizi di alta qualità in tutti gli aspetti della costruzione e ristrutturazione. Dalla pietra e ferro al legno e giardini, offriamo soluzioni complete e innovative per i vostri progetti.'
      },
      services: [
        {
          id: 1,
          icon: '01',
          title: {
            ar: 'أعمال الحجر',
            de: 'Steinarbeiten',
            en: 'Stone Work',
            fr: 'Travaux de Pierre',
            it: 'Lavori in Pietra'
          },
          description: {
            ar: 'أعمال حجرية احترافية للواجهات والأرضيات والجدران مع أعلى معايير الجودة',
            de: 'Professionelle Steinarbeiten für Fassaden, Böden und Wände mit höchsten Qualitätsstandards',
            en: 'Professional stone work for facades, floors and walls with highest quality standards',
            fr: 'Travaux de pierre professionnels pour façades, sols et murs avec les plus hauts standards de qualité',
            it: 'Lavori in pietra professionali per facciate, pavimenti e pareti con i più alti standard di qualità'
          },
          image: concreteWork
        },
        {
          id: 2,
          icon: '02',
          title: {
            ar: 'أعمال الحديد',
            de: 'Eisenarbeiten',
            en: 'Iron Work',
            fr: 'Travaux de Fer',
            it: 'Lavori in Ferro'
          },
          description: {
            ar: 'تركيب وتصنيع الهياكل الحديدية والأبواب والنوافذ بدقة عالية',
            de: 'Installation und Herstellung von Eisenkonstruktionen, Türen und Fenstern mit hoher Präzision',
            en: 'Installation and fabrication of iron structures, doors and windows with high precision',
            fr: 'Installation et fabrication de structures en fer, portes et fenêtres avec haute précision',
            it: 'Installazione e fabbricazione di strutture in ferro, porte e finestre con alta precisione'
          },
          image: steelReinforcement
        },
        {
          id: 3,
          icon: '03',
          title: {
            ar: 'أعمال الخشب',
            de: 'Holzarbeiten',
            en: 'Wood Work',
            fr: 'Travaux de Bois',
            it: 'Lavori in Legno'
          },
          description: {
            ar: 'نجارة احترافية للأبواب والنوافذ والأثاث المخصص بحرفية عالية',
            de: 'Professionelle Tischlerei für Türen, Fenster und maßgefertigte Möbel mit hoher Handwerkskunst',
            en: 'Professional carpentry for doors, windows and custom furniture with high craftsmanship',
            fr: 'Menuiserie professionnelle pour portes, fenêtres et meubles sur mesure avec haute artisanat',
            it: 'Falegnameria professionale per porte, finestre e mobili su misura con alta maestria'
          },
          image: rebarWork
        },
        {
          id: 4,
          icon: '04',
          title: {
            ar: 'تنسيق الحدائق',
            de: 'Gartengestaltung',
            en: 'Garden Design',
            fr: 'Aménagement de Jardins',
            it: 'Progettazione Giardini'
          },
          description: {
            ar: 'تصميم وتنفيذ الحدائق والمساحات الخضراء بأسلوب عصري ومبتكر',
            de: 'Design und Umsetzung von Gärten und Grünflächen in modernem und innovativem Stil',
            en: 'Design and implementation of gardens and green spaces in modern and innovative style',
            fr: 'Conception et réalisation de jardins et espaces verts dans un style moderne et innovant',
            it: 'Progettazione e realizzazione di giardini e spazi verdi in stile moderno e innovativo'
          },
          image: tunnelConstruction
        },
        {
          id: 5,
          icon: '05',
          title: {
            ar: 'ترميم البيوت القديمة',
            de: 'Renovierung alter Häuser',
            en: 'Old House Renovation',
            fr: 'Rénovation de Maisons Anciennes',
            it: 'Ristrutturazione Case Antiche'
          },
          description: {
            ar: 'ترميم وتجديد المباني التاريخية والبيوت القديمة مع الحفاظ على طابعها الأصيل',
            de: 'Restaurierung und Renovierung historischer Gebäude und alter Häuser unter Bewahrung ihres ursprünglichen Charakters',
            en: 'Restoration and renovation of historical buildings and old houses while preserving their original character',
            fr: 'Restauration et rénovation de bâtiments historiques et maisons anciennes en préservant leur caractère original',
            it: 'Restauro e ristrutturazione di edifici storici e case antiche preservando il loro carattere originale'
          },
          image: commercialConcrete
        },
        {
          id: 6,
          icon: '06',
          title: {
            ar: 'ترميم الكنائس',
            de: 'Kirchenrenovierung',
            en: 'Church Restoration',
            fr: 'Restauration d\'Églises',
            it: 'Restauro Chiese'
          },
          description: {
            ar: 'ترميم متخصص للكنائس والمباني الدينية باحترافية وخبرة عالية',
            de: 'Spezialisierte Restaurierung von Kirchen und religiösen Gebäuden mit Professionalität und hoher Expertise',
            en: 'Specialized restoration of churches and religious buildings with professionalism and high expertise',
            fr: 'Restauration spécialisée d\'églises et bâtiments religieux avec professionnalisme et haute expertise',
            it: 'Restauro specializzato di chiese e edifici religiosi con professionalità e alta competenza'
          },
          image: tunnelEquipment
        }
      ],
      offers: [],
      gallery: [],
      contact: {
        phone: '+49 123 456 7890',
        email: 'info@alsbau.de',
        address: {
          ar: 'ألمانيا',
          de: 'Deutschland',
          en: 'Germany',
          fr: 'Allemagne',
          it: 'Germania'
        },
        whatsapp: '+49 123 456 7890',
        facebook: 'https://facebook.com/alsbau',
        instagram: 'https://instagram.com/alsbau'
      },
      workingHours: {
        ar: 'الإثنين - الجمعة: 8:00 - 18:00',
        de: 'Montag - Freitag: 8:00 - 18:00',
        en: 'Monday - Friday: 8:00 - 18:00',
        fr: 'Lundi - Vendredi: 8:00 - 18:00',
        it: 'Lunedì - Venerdì: 8:00 - 18:00'
      }
    }
  })

  // حفظ البيانات عند التغيير
  useEffect(() => {
    localStorage.setItem('alsBauSiteData', JSON.stringify(siteData))
  }, [siteData])

  // التحقق من كلمة المرور
  const handleAdminLogin = () => {
    if (adminPassword === 'admin123') {
      setIsAdminMode(true)
      setShowPasswordDialog(false)
      setAdminPassword('')
    } else {
      alert('كلمة المرور غير صحيحة!')
    }
  }

  // الترجمات
  const translations = {
    ar: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      offers: 'العروض',
      gallery: 'المعرض',
      contact: 'اتصل بنا',
      bookAppointment: 'احجز موعد',
      getQuote: 'احصل على عرض سعر',
      viewAll: 'عرض الكل',
      learnMore: 'اعرف المزيد',
      sendMessage: 'إرسال الرسالة',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      message: 'الرسالة',
      selectDate: 'اختر التاريخ',
      selectTime: 'اختر الوقت',
      selectService: 'اختر الخدمة',
      bookNow: 'احجز الآن',
      contactUs: 'اتصل بنا',
      ourServices: 'خدماتنا',
      specialOffers: 'عروض خاصة',
      ourWork: 'أعمالنا',
      workingHours: 'ساعات العمل',
      followUs: 'تابعنا',
      allRights: 'جميع الحقوق محفوظة',
      admin: 'لوحة التحكم'
    },
    de: {
      home: 'Startseite',
      about: 'Über Uns',
      services: 'Dienstleistungen',
      offers: 'Angebote',
      gallery: 'Galerie',
      contact: 'Kontakt',
      bookAppointment: 'Termin Buchen',
      getQuote: 'Angebot Erhalten',
      viewAll: 'Alle Ansehen',
      learnMore: 'Mehr Erfahren',
      sendMessage: 'Nachricht Senden',
      name: 'Name',
      email: 'E-Mail',
      phone: 'Telefon',
      message: 'Nachricht',
      selectDate: 'Datum Wählen',
      selectTime: 'Zeit Wählen',
      selectService: 'Service Wählen',
      bookNow: 'Jetzt Buchen',
      contactUs: 'Kontaktieren Sie Uns',
      ourServices: 'Unsere Dienstleistungen',
      specialOffers: 'Sonderangebote',
      ourWork: 'Unsere Arbeiten',
      workingHours: 'Öffnungszeiten',
      followUs: 'Folgen Sie Uns',
      allRights: 'Alle Rechte Vorbehalten',
      admin: 'Admin Panel'
    },
    en: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      offers: 'Offers',
      gallery: 'Gallery',
      contact: 'Contact',
      bookAppointment: 'Book Appointment',
      getQuote: 'Get Quote',
      viewAll: 'View All',
      learnMore: 'Learn More',
      sendMessage: 'Send Message',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      selectDate: 'Select Date',
      selectTime: 'Select Time',
      selectService: 'Select Service',
      bookNow: 'Book Now',
      contactUs: 'Contact Us',
      ourServices: 'Our Services',
      specialOffers: 'Special Offers',
      ourWork: 'Our Work',
      workingHours: 'Working Hours',
      followUs: 'Follow Us',
      allRights: 'All Rights Reserved',
      admin: 'Admin Panel'
    },
    fr: {
      home: 'Accueil',
      about: 'À Propos',
      services: 'Services',
      offers: 'Offres',
      gallery: 'Galerie',
      contact: 'Contact',
      bookAppointment: 'Prendre Rendez-vous',
      getQuote: 'Obtenir un Devis',
      viewAll: 'Voir Tout',
      learnMore: 'En Savoir Plus',
      sendMessage: 'Envoyer le Message',
      name: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone',
      message: 'Message',
      selectDate: 'Sélectionner la Date',
      selectTime: 'Sélectionner l\'Heure',
      selectService: 'Sélectionner le Service',
      bookNow: 'Réserver Maintenant',
      contactUs: 'Nous Contacter',
      ourServices: 'Nos Services',
      specialOffers: 'Offres Spéciales',
      ourWork: 'Nos Travaux',
      workingHours: 'Heures d\'Ouverture',
      followUs: 'Suivez-nous',
      allRights: 'Tous Droits Réservés',
      admin: 'Panneau Admin'
    },
    it: {
      home: 'Home',
      about: 'Chi Siamo',
      services: 'Servizi',
      offers: 'Offerte',
      gallery: 'Galleria',
      contact: 'Contatto',
      bookAppointment: 'Prenota Appuntamento',
      getQuote: 'Richiedi Preventivo',
      viewAll: 'Vedi Tutto',
      learnMore: 'Scopri di Più',
      sendMessage: 'Invia Messaggio',
      name: 'Nome',
      email: 'Email',
      phone: 'Telefono',
      message: 'Messaggio',
      selectDate: 'Seleziona Data',
      selectTime: 'Seleziona Ora',
      selectService: 'Seleziona Servizio',
      bookNow: 'Prenota Ora',
      contactUs: 'Contattaci',
      ourServices: 'I Nostri Servizi',
      specialOffers: 'Offerte Speciali',
      ourWork: 'I Nostri Lavori',
      workingHours: 'Orari di Lavoro',
      followUs: 'Seguici',
      allRights: 'Tutti i Diritti Riservati',
      admin: 'Pannello Admin'
    }
  }

  const t = translations[currentLang]

  // وضع المعاينة
  const PreviewMode = () => (
    <div className="min-h-screen bg-white swiss-design" dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header - Swiss Style */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-black z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black flex items-center justify-center">
                <span className="text-yellow-400 font-black text-xl">A</span>
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight leading-none">{siteData.companyName[currentLang]}</h1>
                <p className="text-xs tracking-widest uppercase">{siteData.ownerName[currentLang]}</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#home" className="text-sm font-bold uppercase tracking-wider hover:text-yellow-500 transition-colors">{t.home}</a>
              <a href="#about" className="text-sm font-bold uppercase tracking-wider hover:text-yellow-500 transition-colors">{t.about}</a>
              <a href="#services" className="text-sm font-bold uppercase tracking-wider hover:text-yellow-500 transition-colors">{t.services}</a>
              <a href="#gallery" className="text-sm font-bold uppercase tracking-wider hover:text-yellow-500 transition-colors">{t.gallery}</a>
              <a href="#contact" className="text-sm font-bold uppercase tracking-wider hover:text-yellow-500 transition-colors">{t.contact}</a>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <Select value={currentLang} onValueChange={setCurrentLang}>
                <SelectTrigger className="w-24 border-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ar">AR</SelectItem>
                  <SelectItem value="de">DE</SelectItem>
                  <SelectItem value="en">EN</SelectItem>
                  <SelectItem value="fr">FR</SelectItem>
                  <SelectItem value="it">IT</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                onClick={() => setShowBookingDialog(true)} 
                className="hidden lg:flex bg-yellow-400 text-black hover:bg-yellow-500 font-bold"
              >
                {t.bookAppointment}
              </Button>
              <Button 
                onClick={() => setShowPasswordDialog(true)} 
                variant="outline" 
                size="icon"
                className="border-black"
              >
                <Settings className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                variant="outline"
                size="icon"
                className="lg:hidden border-black"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pt-4 border-t border-black space-y-3">
              <a href="#home" className="block text-sm font-bold uppercase tracking-wider hover:text-yellow-500">{t.home}</a>
              <a href="#about" className="block text-sm font-bold uppercase tracking-wider hover:text-yellow-500">{t.about}</a>
              <a href="#services" className="block text-sm font-bold uppercase tracking-wider hover:text-yellow-500">{t.services}</a>
              <a href="#gallery" className="block text-sm font-bold uppercase tracking-wider hover:text-yellow-500">{t.gallery}</a>
              <a href="#contact" className="block text-sm font-bold uppercase tracking-wider hover:text-yellow-500">{t.contact}</a>
              <Button 
                onClick={() => setShowBookingDialog(true)} 
                className="w-full bg-yellow-400 text-black hover:bg-yellow-500 font-bold"
              >
                {t.bookAppointment}
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section - Swiss Grid */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-yellow-400 text-black text-xs font-black uppercase tracking-widest mb-6">
                {t.home}
              </div>
              <h2 className="text-7xl lg:text-8xl font-black leading-none mb-6 tracking-tight">
                {siteData.companyName[currentLang]}
              </h2>
              <p className="text-2xl font-light leading-relaxed mb-8 max-w-xl">
                {siteData.tagline[currentLang]}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => setShowBookingDialog(true)}
                  size="lg" 
                  className="bg-black text-white hover:bg-gray-800 font-bold px-8 py-6 text-lg"
                >
                  {t.bookAppointment}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  onClick={() => setShowContactDialog(true)}
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-black font-bold px-8 py-6 text-lg"
                >
                  {t.contactUs}
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-yellow-400 absolute -z-10 top-8 left-8"></div>
              <img 
                src={concreteWork} 
                alt="Construction" 
                className="w-full aspect-square object-cover border-4 border-black"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="text-9xl font-black text-yellow-400 opacity-20">01</div>
              <h3 className="text-5xl font-black mb-6 tracking-tight">{siteData.aboutTitle[currentLang]}</h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xl leading-relaxed font-light">
                {siteData.aboutDescription[currentLang]}
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                <div className="border-l-4 border-black pl-6">
                  <div className="text-4xl font-black mb-2">15+</div>
                  <div className="text-sm uppercase tracking-wider font-bold">
                    {currentLang === 'ar' ? 'سنوات خبرة' :
                     currentLang === 'de' ? 'Jahre Erfahrung' :
                     currentLang === 'en' ? 'Years Experience' :
                     currentLang === 'fr' ? 'Années d\'Expérience' :
                     'Anni di Esperienza'}
                  </div>
                </div>
                <div className="border-l-4 border-yellow-400 pl-6">
                  <div className="text-4xl font-black mb-2">500+</div>
                  <div className="text-sm uppercase tracking-wider font-bold">
                    {currentLang === 'ar' ? 'مشروع منجز' :
                     currentLang === 'de' ? 'Projekte Abgeschlossen' :
                     currentLang === 'en' ? 'Projects Completed' :
                     currentLang === 'fr' ? 'Projets Terminés' :
                     'Progetti Completati'}
                  </div>
                </div>
                <div className="border-l-4 border-black pl-6">
                  <div className="text-4xl font-black mb-2">100%</div>
                  <div className="text-sm uppercase tracking-wider font-bold">
                    {currentLang === 'ar' ? 'رضا العملاء' :
                     currentLang === 'de' ? 'Kundenzufriedenheit' :
                     currentLang === 'en' ? 'Client Satisfaction' :
                     currentLang === 'fr' ? 'Satisfaction Client' :
                     'Soddisfazione Cliente'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      {siteData.offers.length > 0 && (
        <section className="py-20 px-6 bg-yellow-400">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <div className="text-9xl font-black text-black opacity-10">02</div>
              <h3 className="text-5xl font-black tracking-tight -mt-16">{t.specialOffers}</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteData.offers.map(offer => (
                <div key={offer.id} className="bg-white border-4 border-black p-8 hover:translate-x-2 hover:-translate-y-2 transition-transform">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-black">{offer.title[currentLang]}</h4>
                    <Badge className="bg-black text-yellow-400 font-black text-lg px-4 py-2">{offer.discount}</Badge>
                  </div>
                  <p className="text-gray-700 mb-4 font-light">{offer.description[currentLang]}</p>
                  <div className="text-sm font-bold uppercase tracking-wider">
                    {currentLang === 'ar' ? 'صالح حتى: ' :
                     currentLang === 'de' ? 'Gültig bis: ' :
                     currentLang === 'en' ? 'Valid until: ' :
                     currentLang === 'fr' ? 'Valable jusqu\'au: ' :
                     'Valido fino al: '}
                    {offer.validUntil}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Section - Swiss Grid */}
      <section id="services" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="text-9xl font-black text-yellow-400 opacity-20">03</div>
            <h3 className="text-5xl font-black tracking-tight -mt-16 mb-4">{t.ourServices}</h3>
            <p className="text-xl font-light max-w-2xl mx-auto">
              {currentLang === 'ar' ? 'حلول بناء شاملة ومتكاملة' :
               currentLang === 'de' ? 'Umfassende und integrierte Baulösungen' :
               currentLang === 'en' ? 'Comprehensive and integrated construction solutions' :
               currentLang === 'fr' ? 'Solutions de construction complètes et intégrées' :
               'Soluzioni di costruzione complete e integrate'}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.services.map(service => (
              <div key={service.id} className="group">
                <div className="relative overflow-hidden mb-6">
                  <div className="aspect-[4/3] overflow-hidden border-4 border-black">
                    <img 
                      src={service.image} 
                      alt={service.title[currentLang]}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-400 border-2 border-black flex items-center justify-center">
                    <span className="text-2xl font-black">{service.icon}</span>
                  </div>
                </div>
                <h4 className="text-2xl font-black mb-3 tracking-tight">{service.title[currentLang]}</h4>
                <p className="text-gray-700 font-light leading-relaxed mb-4">{service.description[currentLang]}</p>
                <Button variant="link" className="p-0 h-auto font-bold text-black hover:text-yellow-500">
                  {t.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {siteData.gallery.length > 0 && (
        <section id="gallery" className="py-20 px-6 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <div className="text-9xl font-black text-yellow-400 opacity-20">04</div>
              <h3 className="text-5xl font-black tracking-tight -mt-16">{t.ourWork}</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteData.gallery.map((img, idx) => (
                <div key={idx} className="aspect-square overflow-hidden border-4 border-black hover:border-yellow-400 transition-colors">
                  <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="py-20 px-6 bg-black text-white">
        <div className="container mx-auto text-center">
          <h3 className="text-6xl font-black mb-6 tracking-tight">
            {currentLang === 'ar' ? 'هل أنت مستعد لبدء مشروعك؟' :
             currentLang === 'de' ? 'Bereit, Ihr Projekt zu Starten?' :
             currentLang === 'en' ? 'Ready to Start Your Project?' :
             currentLang === 'fr' ? 'Prêt à Démarrer Votre Projet?' :
             'Pronti a Iniziare il Vostro Progetto?'}
          </h3>
          <p className="text-xl font-light mb-8 max-w-2xl mx-auto">
            {currentLang === 'ar' ? 'احجز موعد استشارة مجانية اليوم' :
             currentLang === 'de' ? 'Buchen Sie heute einen kostenlosen Beratungstermin' :
             currentLang === 'en' ? 'Book a free consultation appointment today' :
             currentLang === 'fr' ? 'Réservez un rendez-vous de consultation gratuit aujourd\'hui' :
             'Prenota oggi un appuntamento di consulenza gratuito'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={() => setShowBookingDialog(true)}
              size="lg" 
              className="bg-yellow-400 text-black hover:bg-yellow-500 font-bold px-8 py-6 text-lg"
            >
              <CalendarIcon className="w-5 h-5 mr-2" />
              {t.bookAppointment}
            </Button>
            <Button 
              onClick={() => setShowContactDialog(true)}
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-black font-bold px-8 py-6 text-lg"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              {t.contactUs}
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="border-l-4 border-black pl-8">
              <Phone className="w-8 h-8 mb-4" />
              <h4 className="text-xl font-black mb-2 uppercase tracking-wider">{t.phone}</h4>
              <a href={`tel:${siteData.contact.phone}`} className="text-lg hover:text-yellow-500">
                {siteData.contact.phone}
              </a>
            </div>
            <div className="border-l-4 border-yellow-400 pl-8">
              <Mail className="w-8 h-8 mb-4" />
              <h4 className="text-xl font-black mb-2 uppercase tracking-wider">{t.email}</h4>
              <a href={`mailto:${siteData.contact.email}`} className="text-lg hover:text-yellow-500">
                {siteData.contact.email}
              </a>
            </div>
            <div className="border-l-4 border-black pl-8">
              <MapPin className="w-8 h-8 mb-4" />
              <h4 className="text-xl font-black mb-2 uppercase tracking-wider">
                {currentLang === 'ar' ? 'العنوان' :
                 currentLang === 'de' ? 'Adresse' :
                 currentLang === 'en' ? 'Address' :
                 currentLang === 'fr' ? 'Adresse' :
                 'Indirizzo'}
              </h4>
              <p className="text-lg">{siteData.contact.address[currentLang]}</p>
            </div>
          </div>
          <div className="mt-12 pt-12 border-t-2 border-black">
            <div className="flex flex-wrap justify-between items-center gap-6">
              <div>
                <h4 className="text-xl font-black mb-2 uppercase tracking-wider">{t.workingHours}</h4>
                <p className="text-lg font-light">{siteData.workingHours[currentLang]}</p>
              </div>
              <div>
                <h4 className="text-xl font-black mb-4 uppercase tracking-wider">{t.followUs}</h4>
                <div className="flex gap-4">
                  {siteData.contact.whatsapp && (
                    <a href={`https://wa.me/${siteData.contact.whatsapp.replace(/[^0-9]/g, '')}`} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="w-12 h-12 bg-black hover:bg-yellow-400 text-white hover:text-black border-2 border-black flex items-center justify-center transition-colors">
                      <MessageSquare className="w-5 h-5" />
                    </a>
                  )}
                  {siteData.contact.facebook && (
                    <a href={siteData.contact.facebook} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="w-12 h-12 bg-black hover:bg-yellow-400 text-white hover:text-black border-2 border-black flex items-center justify-center transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                  )}
                  {siteData.contact.instagram && (
                    <a href={siteData.contact.instagram} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="w-12 h-12 bg-black hover:bg-yellow-400 text-white hover:text-black border-2 border-black flex items-center justify-center transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-6">
        <div className="container mx-auto text-center">
          <p className="font-bold uppercase tracking-widest">
            © 2025 {siteData.companyName[currentLang]} - {t.allRights}
          </p>
        </div>
      </footer>

      {/* Booking Dialog */}
      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black">{t.bookAppointment}</DialogTitle>
            <DialogDescription>
              {currentLang === 'ar' ? 'املأ النموذج أدناه لحجز موعد استشارة' :
               currentLang === 'de' ? 'Füllen Sie das Formular aus, um einen Beratungstermin zu buchen' :
               currentLang === 'en' ? 'Fill out the form below to book a consultation appointment' :
               currentLang === 'fr' ? 'Remplissez le formulaire ci-dessous pour réserver un rendez-vous de consultation' :
               'Compila il modulo sottostante per prenotare un appuntamento di consulenza'}
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-6 mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="font-bold">{t.name}</Label>
                <Input placeholder={t.name} className="border-black" />
              </div>
              <div>
                <Label className="font-bold">{t.phone}</Label>
                <Input type="tel" placeholder={t.phone} className="border-black" />
              </div>
            </div>
            <div>
              <Label className="font-bold">{t.email}</Label>
              <Input type="email" placeholder={t.email} className="border-black" />
            </div>
            <div>
              <Label className="font-bold">{t.selectService}</Label>
              <Select>
                <SelectTrigger className="border-black">
                  <SelectValue placeholder={t.selectService} />
                </SelectTrigger>
                <SelectContent>
                  {siteData.services.map(service => (
                    <SelectItem key={service.id} value={service.id.toString()}>
                      {service.title[currentLang]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="font-bold">{t.selectDate}</Label>
                <Input type="date" className="border-black" />
              </div>
              <div>
                <Label className="font-bold">{t.selectTime}</Label>
                <Select>
                  <SelectTrigger className="border-black">
                    <SelectValue placeholder={t.selectTime} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="08:00">08:00</SelectItem>
                    <SelectItem value="09:00">09:00</SelectItem>
                    <SelectItem value="10:00">10:00</SelectItem>
                    <SelectItem value="11:00">11:00</SelectItem>
                    <SelectItem value="12:00">12:00</SelectItem>
                    <SelectItem value="13:00">13:00</SelectItem>
                    <SelectItem value="14:00">14:00</SelectItem>
                    <SelectItem value="15:00">15:00</SelectItem>
                    <SelectItem value="16:00">16:00</SelectItem>
                    <SelectItem value="17:00">17:00</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="font-bold">{t.message}</Label>
              <Textarea placeholder={t.message} rows={4} className="border-black" />
            </div>
            <Button type="submit" className="w-full bg-yellow-400 text-black hover:bg-yellow-500 font-bold py-6 text-lg">
              {t.bookNow}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Contact Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black">{t.contactUs}</DialogTitle>
            <DialogDescription>
              {currentLang === 'ar' ? 'أرسل لنا رسالة وسنرد عليك في أقرب وقت' :
               currentLang === 'de' ? 'Senden Sie uns eine Nachricht und wir werden uns so schnell wie möglich bei Ihnen melden' :
               currentLang === 'en' ? 'Send us a message and we will get back to you as soon as possible' :
               currentLang === 'fr' ? 'Envoyez-nous un message et nous vous répondrons dans les plus brefs délais' :
               'Inviaci un messaggio e ti risponderemo il prima possibile'}
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-6 mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="font-bold">{t.name}</Label>
                <Input placeholder={t.name} className="border-black" />
              </div>
              <div>
                <Label className="font-bold">{t.phone}</Label>
                <Input type="tel" placeholder={t.phone} className="border-black" />
              </div>
            </div>
            <div>
              <Label className="font-bold">{t.email}</Label>
              <Input type="email" placeholder={t.email} className="border-black" />
            </div>
            <div>
              <Label className="font-bold">{t.message}</Label>
              <Textarea placeholder={t.message} rows={6} className="border-black" />
            </div>
            <Button type="submit" className="w-full bg-black text-white hover:bg-gray-800 font-bold py-6 text-lg">
              {t.sendMessage}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )

  // وضع الإدارة (نفس الكود السابق)
  const AdminMode = () => {
    const [activeTab, setActiveTab] = useState('general')
    const [editingService, setEditingService] = useState(null)
    const [newOffer, setNewOffer] = useState({
      title: { ar: '', de: '', en: '', fr: '', it: '' },
      description: { ar: '', de: '', en: '', fr: '', it: '' },
      discount: '',
      validUntil: ''
    })

    const updateSiteData = (field, value) => {
      setSiteData(prev => ({ ...prev, [field]: value }))
    }

    const updateService = (id, field, lang, value) => {
      setSiteData(prev => ({
        ...prev,
        services: prev.services.map(s => 
          s.id === id ? { ...s, [field]: { ...s[field], [lang]: value } } : s
        )
      }))
    }

    const addOffer = () => {
      if (newOffer.title.ar && newOffer.discount) {
        setSiteData(prev => ({
          ...prev,
          offers: [...prev.offers, { ...newOffer, id: Date.now() }]
        }))
        setNewOffer({
          title: { ar: '', de: '', en: '', fr: '', it: '' },
          description: { ar: '', de: '', en: '', fr: '', it: '' },
          discount: '',
          validUntil: ''
        })
      }
    }

    const deleteOffer = (id) => {
      setSiteData(prev => ({
        ...prev,
        offers: prev.offers.filter(o => o.id !== id)
      }))
    }

    const handleImageUpload = (e) => {
      const files = Array.from(e.target.files)
      files.forEach(file => {
        const reader = new FileReader()
        reader.onload = (event) => {
          setSiteData(prev => ({
            ...prev,
            gallery: [...prev.gallery, event.target.result]
          }))
        }
        reader.readAsDataURL(file)
      })
    }

    const deleteGalleryImage = (index) => {
      setSiteData(prev => ({
        ...prev,
        gallery: prev.gallery.filter((_, i) => i !== index)
      }))
    }

    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم - ALS.Bau</h1>
                <p className="text-gray-600 mt-1">إدارة محتوى الموقع بالكامل</p>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => setIsAdminMode(false)} variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  معاينة الموقع
                </Button>
                <Button onClick={() => {
                  localStorage.setItem('alsBauSiteData', JSON.stringify(siteData))
                  alert('تم حفظ التغييرات بنجاح!')
                }} className="bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  حفظ التغييرات
                </Button>
              </div>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto">
              <TabsTrigger value="general">
                <Settings className="w-4 h-4 mr-2" />
                عام
              </TabsTrigger>
              <TabsTrigger value="services">
                <Briefcase className="w-4 h-4 mr-2" />
                الخدمات
              </TabsTrigger>
              <TabsTrigger value="offers">
                <Gift className="w-4 h-4 mr-2" />
                العروض
              </TabsTrigger>
              <TabsTrigger value="gallery">
                <ImageIcon className="w-4 h-4 mr-2" />
                المعرض
              </TabsTrigger>
              <TabsTrigger value="contact">
                <MessageSquare className="w-4 h-4 mr-2" />
                التواصل
              </TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>المعلومات العامة</CardTitle>
                  <CardDescription>تحديث معلومات الشركة الأساسية</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {['ar', 'de', 'en', 'fr', 'it'].map(lang => (
                    <div key={lang} className="space-y-4 p-4 border rounded-lg">
                      <h3 className="font-semibold text-lg">
                        {lang === 'ar' ? '🇸🇦 العربية' :
                         lang === 'de' ? '🇩🇪 الألمانية' :
                         lang === 'en' ? '🇬🇧 الإنجليزية' :
                         lang === 'fr' ? '🇫🇷 الفرنسية' :
                         '🇮🇹 الإيطالية'}
                      </h3>
                      <div>
                        <Label>اسم الشركة</Label>
                        <Input 
                          value={siteData.companyName[lang]}
                          onChange={(e) => updateSiteData('companyName', { ...siteData.companyName, [lang]: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>اسم المالك</Label>
                        <Input 
                          value={siteData.ownerName[lang]}
                          onChange={(e) => updateSiteData('ownerName', { ...siteData.ownerName, [lang]: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>الشعار</Label>
                        <Input 
                          value={siteData.tagline[lang]}
                          onChange={(e) => updateSiteData('tagline', { ...siteData.tagline, [lang]: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>عنوان القسم "عنا"</Label>
                        <Input 
                          value={siteData.aboutTitle[lang]}
                          onChange={(e) => updateSiteData('aboutTitle', { ...siteData.aboutTitle, [lang]: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>وصف الشركة</Label>
                        <Textarea 
                          value={siteData.aboutDescription[lang]}
                          onChange={(e) => updateSiteData('aboutDescription', { ...siteData.aboutDescription, [lang]: e.target.value })}
                          rows={4}
                        />
                      </div>
                      <div>
                        <Label>ساعات العمل</Label>
                        <Input 
                          value={siteData.workingHours[lang]}
                          onChange={(e) => updateSiteData('workingHours', { ...siteData.workingHours, [lang]: e.target.value })}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Services */}
            <TabsContent value="services" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>إدارة الخدمات</CardTitle>
                  <CardDescription>تحديث معلومات الخدمات المقدمة</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {siteData.services.map(service => (
                    <div key={service.id} className="p-4 border rounded-lg space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                          <span className="text-2xl font-black">{service.icon}</span>
                          {service.title.ar}
                        </h3>
                        <Button
                          variant={editingService === service.id ? "secondary" : "outline"}
                          size="sm"
                          onClick={() => setEditingService(editingService === service.id ? null : service.id)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          {editingService === service.id ? 'إخفاء' : 'تعديل'}
                        </Button>
                      </div>
                      
                      {editingService === service.id && (
                        <div className="space-y-4 pt-4 border-t">
                          {['ar', 'de', 'en', 'fr', 'it'].map(lang => (
                            <div key={lang} className="space-y-3 p-3 bg-gray-50 rounded">
                              <h4 className="font-medium">
                                {lang === 'ar' ? '🇸🇦 العربية' :
                                 lang === 'de' ? '🇩🇪 الألمانية' :
                                 lang === 'en' ? '🇬🇧 الإنجليزية' :
                                 lang === 'fr' ? '🇫🇷 الفرنسية' :
                                 '🇮🇹 الإيطالية'}
                              </h4>
                              <div>
                                <Label>العنوان</Label>
                                <Input 
                                  value={service.title[lang]}
                                  onChange={(e) => updateService(service.id, 'title', lang, e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>الوصف</Label>
                                <Textarea 
                                  value={service.description[lang]}
                                  onChange={(e) => updateService(service.id, 'description', lang, e.target.value)}
                                  rows={3}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Offers */}
            <TabsContent value="offers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>إدارة العروض الخاصة</CardTitle>
                  <CardDescription>إضافة وإدارة العروض والتخفيضات</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Add New Offer */}
                  <div className="p-4 border-2 border-dashed rounded-lg space-y-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <Plus className="w-5 h-5" />
                      إضافة عرض جديد
                    </h3>
                    {['ar', 'de', 'en', 'fr', 'it'].map(lang => (
                      <div key={lang} className="space-y-3 p-3 bg-gray-50 rounded">
                        <h4 className="font-medium">
                          {lang === 'ar' ? '🇸🇦 العربية' :
                           lang === 'de' ? '🇩🇪 الألمانية' :
                           lang === 'en' ? '🇬🇧 الإنجليزية' :
                           lang === 'fr' ? '🇫🇷 الفرنسية' :
                           '🇮🇹 الإيطالية'}
                        </h4>
                        <div>
                          <Label>عنوان العرض</Label>
                          <Input 
                            value={newOffer.title[lang]}
                            onChange={(e) => setNewOffer(prev => ({
                              ...prev,
                              title: { ...prev.title, [lang]: e.target.value }
                            }))}
                            placeholder="مثال: عرض الربيع الخاص"
                          />
                        </div>
                        <div>
                          <Label>وصف العرض</Label>
                          <Textarea 
                            value={newOffer.description[lang]}
                            onChange={(e) => setNewOffer(prev => ({
                              ...prev,
                              description: { ...prev.description, [lang]: e.target.value }
                            }))}
                            rows={2}
                            placeholder="وصف تفصيلي للعرض"
                          />
                        </div>
                      </div>
                    ))}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>نسبة الخصم</Label>
                        <Input 
                          value={newOffer.discount}
                          onChange={(e) => setNewOffer(prev => ({ ...prev, discount: e.target.value }))}
                          placeholder="مثال: -20%"
                        />
                      </div>
                      <div>
                        <Label>صالح حتى تاريخ</Label>
                        <Input 
                          type="date"
                          value={newOffer.validUntil}
                          onChange={(e) => setNewOffer(prev => ({ ...prev, validUntil: e.target.value }))}
                        />
                      </div>
                    </div>
                    <Button onClick={addOffer} className="w-full bg-green-600 hover:bg-green-700">
                      <Plus className="w-4 h-4 mr-2" />
                      إضافة العرض
                    </Button>
                  </div>

                  {/* Existing Offers */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">العروض الحالية</h3>
                    {siteData.offers.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">لا توجد عروض حالياً</p>
                    ) : (
                      siteData.offers.map(offer => (
                        <div key={offer.id} className="p-4 border rounded-lg flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="font-semibold text-lg">{offer.title.ar}</h4>
                            <p className="text-gray-600 mt-1">{offer.description.ar}</p>
                            <div className="flex gap-4 mt-2">
                              <Badge className="bg-red-500">{offer.discount}</Badge>
                              <span className="text-sm text-gray-500">صالح حتى: {offer.validUntil}</span>
                            </div>
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => deleteOffer(offer.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Gallery */}
            <TabsContent value="gallery" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>معرض الصور</CardTitle>
                  <CardDescription>إدارة صور أعمالك ومشاريعك</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <ImageIcon className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <Label htmlFor="gallery-upload" className="cursor-pointer">
                      <div className="text-lg font-semibold text-gray-700 mb-2">
                        اضغط لرفع الصور
                      </div>
                      <div className="text-sm text-gray-500">
                        يمكنك رفع عدة صور في نفس الوقت
                      </div>
                    </Label>
                    <Input 
                      id="gallery-upload"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>

                  {siteData.gallery.length > 0 && (
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {siteData.gallery.map((img, idx) => (
                        <div key={idx} className="relative group aspect-square">
                          <img 
                            src={img} 
                            alt={`Gallery ${idx + 1}`}
                            className="w-full h-full object-cover rounded-lg"
                          />
                          <Button
                            variant="destructive"
                            size="sm"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => deleteGalleryImage(idx)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contact */}
            <TabsContent value="contact" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>معلومات التواصل</CardTitle>
                  <CardDescription>تحديث معلومات الاتصال وروابط التواصل الاجتماعي</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label>رقم الهاتف</Label>
                      <Input 
                        value={siteData.contact.phone}
                        onChange={(e) => updateSiteData('contact', { ...siteData.contact, phone: e.target.value })}
                        placeholder="+49 123 456 7890"
                      />
                    </div>
                    <div>
                      <Label>البريد الإلكتروني</Label>
                      <Input 
                        type="email"
                        value={siteData.contact.email}
                        onChange={(e) => updateSiteData('contact', { ...siteData.contact, email: e.target.value })}
                        placeholder="info@alsbau.de"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">العنوان (بجميع اللغات)</h3>
                    {['ar', 'de', 'en', 'fr', 'it'].map(lang => (
                      <div key={lang}>
                        <Label>
                          {lang === 'ar' ? '🇸🇦 العربية' :
                           lang === 'de' ? '🇩🇪 الألمانية' :
                           lang === 'en' ? '🇬🇧 الإنجليزية' :
                           lang === 'fr' ? '🇫🇷 الفرنسية' :
                           '🇮🇹 الإيطالية'}
                        </Label>
                        <Input 
                          value={siteData.contact.address[lang]}
                          onChange={(e) => updateSiteData('contact', { 
                            ...siteData.contact, 
                            address: { ...siteData.contact.address, [lang]: e.target.value }
                          })}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      روابط التواصل الاجتماعي
                    </h3>
                    <div>
                      <Label>رقم واتساب</Label>
                      <Input 
                        value={siteData.contact.whatsapp}
                        onChange={(e) => updateSiteData('contact', { ...siteData.contact, whatsapp: e.target.value })}
                        placeholder="+49 123 456 7890"
                      />
                    </div>
                    <div>
                      <Label>رابط فيسبوك</Label>
                      <Input 
                        value={siteData.contact.facebook}
                        onChange={(e) => updateSiteData('contact', { ...siteData.contact, facebook: e.target.value })}
                        placeholder="https://facebook.com/alsbau"
                      />
                    </div>
                    <div>
                      <Label>رابط إنستغرام</Label>
                      <Input 
                        value={siteData.contact.instagram}
                        onChange={(e) => updateSiteData('contact', { ...siteData.contact, instagram: e.target.value })}
                        placeholder="https://instagram.com/alsbau"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    )
  }

  return (
    <>
      {isAdminMode ? <AdminMode /> : <PreviewMode />}
      
      {/* Password Dialog */}
      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تسجيل الدخول إلى لوحة التحكم</DialogTitle>
            <DialogDescription>
              أدخل كلمة المرور للوصول إلى لوحة التحكم
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>كلمة المرور</Label>
              <Input 
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                placeholder="أدخل كلمة المرور"
              />
              <p className="text-sm text-gray-500 mt-2">
                كلمة المرور الافتراضية: <code className="bg-gray-100 px-2 py-1 rounded">admin123</code>
              </p>
            </div>
            <Button onClick={handleAdminLogin} className="w-full">
              تسجيل الدخول
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default App
