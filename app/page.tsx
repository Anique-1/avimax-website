"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Plane,
  Shield,
  Globe,
  Handshake,
  Clock,
  Users,
  Award,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Target,
  Eye,
} from "lucide-react"

export default function AvimaxxHomepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [activeMissionTab, setActiveMissionTab] = useState("mission")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "why-us", "mission-vision", "services", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    console.log("[v0] Scrolling to section:", sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      const navHeight = 80
      const elementPosition = element.offsetTop - navHeight
      console.log("[v0] Element found, scrolling to position:", elementPosition)

      requestAnimationFrame(() => {
        window.scrollTo({
          top: elementPosition,
          behavior: "smooth",
        })
      })
    } else {
      console.log("[v0] Element not found:", sectionId)
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={`bubble-${i}`}
            className="absolute rounded-full bg-gradient-to-br from-amber-200/30 to-orange-300/30 animate-bubble"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 60}px`,
              height: `${20 + Math.random() * 60}px`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}

        {/* Sand Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-400 rounded-full animate-sand-particle opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          />
        ))}

        {/* Flying Planes */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute text-amber-600 opacity-20"
            style={{
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${i * 5}s`,
            }}
          >
            <Plane className="w-8 h-8 animate-fly-across" />
          </div>
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img
                src="/avimax logo_1.png"
                alt="AVIMAXX Logo"
                className="h-15 w-40"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "why-us", label: "Why Us" },
                { id: "mission-vision", label: "Mission & Vision" },
                { id: "services", label: "Services" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-semibold transition-all duration-300 hover:text-primary cursor-pointer hover:scale-105 ${
                    activeSection === item.id ? "text-primary" : "text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-border">
              <div className="flex flex-col space-y-4 pt-4">
                {[
                  { id: "home", label: "Home" },
                  { id: "about", label: "About" },
                  { id: "why-us", label: "Why Us" },
                  { id: "mission-vision", label: "Mission & Vision" },
                  { id: "services", label: "Services" },
                  { id: "contact", label: "Contact" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left text-sm font-semibold text-foreground hover:text-primary transition-colors cursor-pointer p-2 hover:bg-white/10 rounded-lg"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/professional-aviation-team-with-aircraft-in-backgr.png"
            alt="AVIMAXX Aviation Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-amber-50/80 via-orange-50/80 to-red-50/80"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="glass-card p-8 md:p-12 rounded-2xl max-w-4xl mx-auto">
            <div className="animate-float">
              <Plane className="w-16 h-16 text-primary mx-auto mb-6" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-foreground mb-6 text-balance">
              AVIMAXX: Reputable Aviation Service Provider in the Kingdom of Bahrain
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              Providing complete aviation solutions that balance cost, efficiency, and reliability.
            </p>
            <Button
              size="lg"
              className="animate-glow text-lg px-8 py-4 cursor-pointer hover:scale-105 transition-transform"
              onClick={() => scrollToSection("contact")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-foreground mb-4 relative inline-block">
              About AVIMAXX
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"></div>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-foreground mb-6">Professional Aviation Excellence</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                AVIMAXX stands as a beacon of excellence in the aviation industry, serving the Kingdom of Bahrain with
                unparalleled dedication and expertise. Our team of seasoned aviation professionals brings decades of
                combined experience to every project.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We understand that aviation is not just about transportation—it's about connecting people, facilitating
                business, and enabling dreams to take flight. That's why we've built our reputation on delivering
                solutions that exceed expectations while maintaining the highest safety standards.
              </p>
            </div>

            <div className="relative">
              <div className="glass-card p-8 rounded-2xl">
                <img
                  src="/professional-aviation-team-with-aircraft-in-backgr.png"
                  alt="AVIMAXX Professional Team"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <div className="absolute top-4 right-4">
                  <Plane className="w-12 h-12 text-primary animate-float" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why AVIMAXX Section */}
      <section id="why-us" className="py-20 bg-gradient-to-r from-amber-100/50 to-orange-100/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-foreground mb-4">Why Choose AVIMAXX</h2>
            <p className="text-xl text-muted-foreground">Excellence in every aspect of aviation services</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: "Highest Level of Professionalism",
                description: "Our team maintains the highest standards of professional conduct and expertise.",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Reliable Flight Support",
                description: "Comprehensive flight support services you can depend on, 24/7.",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Dedicated Aviation Professionals",
                description: "Experienced professionals committed to your aviation needs.",
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Cost Effective Solutions",
                description: "Competitive pricing without compromising on quality or safety.",
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "24/7 Availability",
                description: "Round-the-clock support for all your aviation requirements.",
              },
              {
                icon: <Handshake className="w-8 h-8" />,
                title: "20 Years in Aviation",
                description: "Two decades of proven excellence and satisfied clientele.",
              },
            ].map((feature, index) => (
              <Card key={index} className="glass-card border-0 hover:scale-105 transition-transform duration-300 group">
                <CardHeader className="text-center">
                  <div className="text-primary mb-4 group-hover:animate-float">{feature.icon}</div>
                  <CardTitle className="text-lg font-bold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission-vision" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">Mission, Vision & Values</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-balance">
              Discover the principles and aspirations that drive AVIMAXX forward, shaping our commitment to aviation
              excellence.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button
                onClick={() => setActiveMissionTab("mission")}
                className={`flex items-center space-x-3 px-8 py-4 rounded-2xl glass-card border-0 transition-all duration-300 hover:scale-105 ${
                  activeMissionTab === "mission"
                    ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg"
                    : "text-foreground hover:bg-amber-50"
                }`}
              >
                <Target className="w-6 h-6" />
                <span className="font-semibold text-lg">Our Mission</span>
              </button>

              <button
                onClick={() => setActiveMissionTab("vision")}
                className={`flex items-center space-x-3 px-8 py-4 rounded-2xl glass-card border-0 transition-all duration-300 hover:scale-105 ${
                  activeMissionTab === "vision"
                    ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg"
                    : "text-foreground hover:bg-amber-50"
                }`}
              >
                <Eye className="w-6 h-6" />
                <span className="font-semibold text-lg">Our Vision</span>
              </button>

              <button
                onClick={() => setActiveMissionTab("values")}
                className={`flex items-center space-x-3 px-8 py-4 rounded-2xl glass-card border-0 transition-all duration-300 hover:scale-105 ${
                  activeMissionTab === "values"
                    ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg"
                    : "text-foreground hover:bg-amber-50"
                }`}
              >
                <Shield className="w-6 h-6" />
                <span className="font-semibold text-lg">Our Values</span>
              </button>
            </div>

            <div className="glass-card p-8 md:p-12 rounded-2xl min-h-[300px]">
              {activeMissionTab === "mission" && (
                <div className="animate-in fade-in duration-500">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">Our Mission</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To provide exceptional aviation services that exceed client expectations while maintaining the
                    highest standards of safety, reliability, and professionalism. We are committed to being the
                    preferred aviation partner in the Kingdom of Bahrain, delivering innovative solutions that enable
                    our clients to achieve their goals efficiently and cost-effectively.
                  </p>
                </div>
              )}

              {activeMissionTab === "vision" && (
                <div className="animate-in fade-in duration-500">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full">
                      <Eye className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">Our Vision</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To be the leading aviation service provider in the Middle East, recognized for our unwavering
                    commitment to excellence, innovation, and customer satisfaction. We envision a future where AVIMAXX
                    sets the standard for aviation services, contributing to the growth and development of the aviation
                    industry in the region.
                  </p>
                </div>
              )}

              {activeMissionTab === "values" && (
                <div className="animate-in fade-in duration-500">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">Our Values</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 bg-amber-50 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>Safety First</span>
                      </h4>
                      <p className="text-muted-foreground">Uncompromising commitment to safety in all operations.</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>Excellence</span>
                      </h4>
                      <p className="text-muted-foreground">Striving for perfection in every service we provide.</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>Integrity</span>
                      </h4>
                      <p className="text-muted-foreground">Honest, transparent, and ethical business practices.</p>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>Innovation</span>
                      </h4>
                      <p className="text-muted-foreground">Embracing new technologies and methodologies.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-r from-orange-100/50 to-red-100/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-foreground mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground">Comprehensive aviation solutions tailored to your needs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Aircraft Charter Services",
                description: "Premium charter flights with flexible scheduling and personalized service.",
                features: ["Private Jets", "Helicopter Charter", "Cargo Aircraft", "Medical Evacuation"],
              },
              {
                title: "Flight Support Services",
                description: "Complete ground handling and flight operations support.",
                features: ["Ground Handling", "Fuel Services", "Catering", "Crew Accommodation"],
              },
              {
                title: "Aircraft Management",
                description: "Full-service aircraft management and maintenance programs.",
                features: [
                  "Maintenance Planning",
                  "Regulatory Compliance",
                  "Crew Management",
                  "Insurance Coordination",
                ],
              },
              {
                title: "Aviation Consulting",
                description: "Expert consulting services for aviation businesses and operations.",
                features: ["Regulatory Guidance", "Safety Management", "Operational Efficiency", "Cost Optimization"],
              },
              {
                title: "Permit & Documentation",
                description: "Comprehensive permit processing and documentation services.",
                features: ["Flight Permits", "Customs Clearance", "Immigration Support", "Documentation Processing"],
              },
              {
                title: "Emergency Services",
                description: "24/7 emergency aviation services and rapid response solutions.",
                features: ["Medical Evacuation", "Emergency Charter", "Crisis Management", "Rapid Deployment"],
              },
            ].map((service, index) => (
              <Card key={index} className="glass-card border-0 hover:scale-105 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <Plane className="w-6 h-6 text-primary group-hover:animate-float" />
                    <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <img
              src="/modern-aircraft-charter-fleet-on-tarmac-in-bahrain.png"
              alt="AVIMAXX Aircraft Fleet"
              className="w-full max-w-4xl mx-auto rounded-2xl glass-card p-4"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-foreground mb-4">Contact AVIMAXX</h2>
            <p className="text-xl text-muted-foreground">Ready to take your aviation needs to the next level?</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">First Name</label>
                    <Input
                      placeholder="Your first name"
                      className="glass-input border-2 border-amber-200/50 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Last Name</label>
                    <Input
                      placeholder="Your last name"
                      className="glass-input border-2 border-amber-200/50 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    className="glass-input border-2 border-amber-200/50 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                  <Input
                    type="tel"
                    placeholder="+973 XXXX XXXX"
                    className="glass-input border-2 border-amber-200/50 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Service Required</label>
                  <select className="w-full p-3 rounded-lg glass-input border-2 border-amber-200/50 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-300 bg-white/80 backdrop-blur-sm">
                    <option>Aircraft Charter</option>
                    <option>Flight Support</option>
                    <option>Aircraft Management</option>
                    <option>Aviation Consulting</option>
                    <option>Permits & Documentation</option>
                    <option>Emergency Services</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                  <Textarea
                    placeholder="Tell us about your aviation requirements..."
                    className="glass-input min-h-32 border-2 border-amber-200/50 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-300"
                  />
                </div>
                <Button className="w-full animate-glow hover:scale-105 transition-transform">Send Message</Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">Address</h4>
                      <p className="text-muted-foreground">Building 136, Office 11
Road 503, Block 203
Muharraq - Kingdom of Bahrain.</p>
                    </div>
                  </div>
<div className="flex items-start space-x-4">
  <Phone className="w-6 h-6 text-primary mt-1" />
  <div>
    <h4 className="font-semibold text-foreground">Phone & Messaging</h4>
    <ul className="text-muted-foreground space-y-2">
      <li className="flex items-center space-x-2">
        <Phone className="w-4 h-4 text-primary" />
        <span>Telephone: <a href="tel:+97377610169" className="hover:underline">+973 77 610 169</a></span>
      </li>
      <li className="flex items-center space-x-2">
        <Phone className="w-4 h-4 text-primary rotate-90" />
        <span>Facsimile: <a href="tel:+9731793010" className="hover:underline">+973 17 930 10</a></span>
      </li>
      <li className="flex items-center space-x-2">
        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.2 5.077 4.363.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        </svg>
        <span>WhatsApp: <a href="https://wa.me/97336125777" target="_blank" rel="noopener noreferrer" className="hover:underline">+973 36 125 777</a></span>
      </li>
    </ul>
  </div>
</div>
<div className="flex items-start space-x-4">
  <Mail className="w-6 h-6 text-primary mt-1" />
  <div>
    <h4 className="font-semibold text-foreground">Email</h4>
    <ul className="text-muted-foreground space-y-1">
      <li>
        <a href="mailto:ops@avimaxx.aero" className="hover:underline">ops@avimaxx.aero</a>
      </li>
      <li>
        <a href="mailto:management@avimaxx.aero" className="hover:underline">management@avimaxx.aero</a>
      </li>
      <li>
        <a href="mailto:accounts@avimaxx.aero" className="hover:underline">accounts@avimaxx.aero</a>
      </li>
    </ul>
  </div>
</div>
<div className="flex items-start space-x-4">
  <Clock className="w-6 h-6 text-primary mt-1" />
  <div>
    <h4 className="font-semibold text-foreground">Availability</h4>
    <p className="text-muted-foreground">24/7 Emergency Support</p>
    <div className="ml-2 text-sm text-muted-foreground space-y-1">
      <div><span className="font-semibold">Managing & Operations Director:</span> Syed Nassar Hashim</div>
      <div>Mobile: <a href="tel:+97336125777" className="hover:underline">+973 36 125 777</a></div>
      <div>Email: <a href="mailto:management@avimaxx.aero" className="hover:underline">management@avimaxx.aero</a></div>
    </div>
  </div>
</div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-foreground mb-6">Why Choose Us</h3>
                <div className="space-y-4">
                  {[
                    "20+ years of aviation expertise",
                    "24/7 emergency support",
                    "Competitive pricing",
                    "Highest safety standards",
                    "Personalized service",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        ✓
                      </Badge>
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-sand-particle opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="mb-4">
                <img
                  src="/avimax logo_1.png"
                  alt="AVIMAXX Logo"
                  className="h-16 w-auto"
                />
              </div>
              <p className="text-white/80 leading-relaxed">
                Your trusted aviation partner in the Kingdom of Bahrain, providing exceptional services with 20+ years
                of industry expertise.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {["About", "Services", "Why Us", "Contact"].map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase().replace(" ", "-"))}
                    className="block text-white/80 hover:text-white transition-colors cursor-pointer hover:translate-x-1 duration-300"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <div className="space-y-2 text-white/80">
                <p>Aircraft Charter</p>
                <p>Flight Support</p>
                <p>Aircraft Management</p>
                <p>Aviation Consulting</p>
                <p>Emergency Services</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-white/80">© 2025 AVIMAXX. All rights reserved. | Kingdom of Bahrain</p>
          </div>

          {/* Back to Top */}
          <button
            onClick={() => scrollToSection("home")}
            className="absolute bottom-8 right-8 bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-all duration-300 group cursor-pointer hover:scale-110"
          >
            <Plane className="w-6 h-6 text-white transform rotate-90 group-hover:animate-float" />
          </button>
        </div>
      </footer>
    </div>
  )
}
