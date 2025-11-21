'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const navigate = useSmartNavigation();

  const quickLinks = [
    { label: 'Menu', href: '/menu' },
    { label: 'Reservations', href: '/reservations' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Private Events', href: '/events' },
    { label: 'Gift Cards', href: '/gift-cards' },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Restaurant Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">
                <span data-editable="restaurant-name">Bella Vista</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                <span data-editable="restaurant-description">
                  Experience authentic Italian cuisine crafted with passion and the finest
                  ingredients, bringing the flavors of Italy to your table.
                </span>
              </p>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                    onClick={() => window.open(social.href, '_blank')}
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6 text-foreground">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => navigate(link.href)}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200 text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6 text-foreground">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-muted-foreground">
                  <span data-editable="address">
                    123 Culinary Street
                    <br />
                    Downtown District
                    <br />
                    New York, NY 10001
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground" data-editable="phone">
                  (555) 123-4567
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground" data-editable="email">
                  info@bellavista.com
                </span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-6 text-foreground">Hours</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-muted-foreground space-y-1">
                  <div className="flex justify-between">
                    <span>Mon - Thu</span>
                    <span data-editable="hours-weekday">5:00 PM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fri - Sat</span>
                    <span data-editable="hours-weekend">5:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span data-editable="hours-sunday">4:00 PM - 9:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Newsletter Signup */}
        <div className="text-center mb-12">
          <h4 className="font-semibold mb-4 text-foreground">
            <span data-editable="newsletter-title">Stay Updated</span>
          </h4>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            <span data-editable="newsletter-description">
              Subscribe to our newsletter for special offers, new menu items, and exclusive events.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Subscribe
            </Button>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-muted-foreground text-sm">
            <span data-editable="copyright">
              © 2024 Bella Vista Restaurant. All rights reserved.
            </span>
          </div>

          <div className="flex space-x-6 text-sm">
            <button
              onClick={() => navigate('/privacy')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigate('/terms')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Terms of Service
            </button>
            <button
              onClick={() => navigate('/accessibility')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Accessibility
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
