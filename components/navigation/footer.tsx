"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, ChevronDown } from "lucide-react";
import Newsletter from "./news-letter";

export default function Footer() {
  return (
    <div className="rounded-t-xl px-6 py-12 bg-white mx-5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Logo and Newsletter Section */}
        <div className="md:col-span-1">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Jamaa Funding"
              width={180}
              height={60}
              className="mb-6"
            />
          </Link>

          {/* Social Icons */}
          <div className="flex space-x-3 mb-6">
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center hover:bg-blue-200 transition-colors"
            >
              <Facebook className="w-5 h-5 text-blue-600" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center hover:bg-pink-200 transition-colors"
            >
              <Instagram className="w-5 h-5 text-pink-600" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center hover:bg-blue-200 transition-colors"
            >
              <Linkedin className="w-5 h-5 text-blue-700" />
            </Link>
          </div>

          <Newsletter />
        </div>

        {/* JAMMAFUNDING Column */}
        <div className="pl-16">
          <h3 className="font-semibold text-gray-900 mb-4">JAMMAFUNDING</h3>
          <ul className="space-y-3">
            <li>
              <Link
                href="/blog"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Le blog
              </Link>
            </li>
            <li>
              <Link
                href="/histoire"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                La petite histoire
              </Link>
            </li>
            <li>
              <Link
                href="/conditions"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Conditions générales
              </Link>
            </li>
            <li>
              <Link
                href="/confidentialite"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <Link
                href="/aventure"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Rejoignez l&apos;aventure
              </Link>
            </li>
            <li>
              <Link
                href="/parlent"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Ils parlent de nous
              </Link>
            </li>
            <li>
              <Link
                href="/partenaires"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Partenaires
              </Link>
            </li>
          </ul>
        </div>

        {/* SUPPORT Column */}
        <div className="pl-16">
          <h3 className="font-semibold text-gray-900 mb-4">SUPPORT</h3>
          <ul className="space-y-3">
            <li>
              <Link
                href="/comment-ca-marche"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Comment ça marche ?
              </Link>
            </li>
            <li>
              <Link
                href="/questions"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Questions fréquentes
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Contactez-nous
              </Link>
            </li>
            <li>
              <Link
                href="/suggestion"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Une suggestion ?
              </Link>
            </li>
          </ul>
        </div>

        {/* VISION Column */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">VISION</h3>
          <ul className="space-y-3">
            <li>
              <Link
                href="/charte"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Charte déontologique
              </Link>
            </li>
            <li>
              <Link
                href="/manifeste"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Manifeste
              </Link>
            </li>
            <li>
              <Link
                href="/programme"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Programme d&apos;éthique et de conformité
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-300">
        <p className="text-sm text-gray-700 mb-4 md:mb-0">
          © Copyright Jamaafunding 2017
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/confidentialite"
            className="text-sm text-gray-700 hover:text-gray-900"
          >
            Politique de confidentialité
          </Link>
          <Link
            href="/conditions-service"
            className="text-sm text-gray-700 hover:text-gray-900"
          >
            Conditions de service
          </Link>
          <Link
            href="/cookies"
            className="text-sm text-gray-700 hover:text-gray-900"
          >
            Paramètres des cookies
          </Link>

          {/* Language Selector */}
          <button className="flex items-center space-x-1 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            <span>ENG</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
