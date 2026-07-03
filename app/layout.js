import Authprovider from "@/components/Authprovider/Authprovider";
import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";
import { FooterLinks } from "@/components/FooterLinks";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import Popup from "@/components/Popup";
import Script from "next/script";
// import Head from "next/head";
// import Popup from "@/components/Ppoup";

export async function generateMetadata() {
  return {
    title: "Discover Find Top Boarding Schools in Moments | Edukaro",
    description:
      "Easily find the best boarding schools for your needs. Explore top-rated options, compare facilities, and choose the perfect one in just seconds!",
    icons: [{ rel: "icon", url: "/edukarologo1.png" }],

    verification: {
      google: "FxthpetvH-NizObYbJiNC9f-6m6BzucnXVa9WMpUSNk",
    },

    other: [
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, shrink-to-fit=no",
      },
      {
        name: "keywords",
        content:
          "School Admissions, School consultancy, Online School Listings, Boarding School Listings, Trusted School Consultancy",
      },
      {
        name: "application-name",
        content: "Edukaro",
      },
    ],

    openGraph: {
      locale: "en_US",
      type: "website",
      title: "Find Top Boarding Schools in Moments | Edukaro",
      description:
        "Easily find the best boarding schools for your needs. Explore top-rated options, compare facilities, and choose the perfect one in just seconds!",
      url: "https://www.edukaro.com/",
      site_name: "Edukaro",
      images: [
        {
          url: "https://edukaro.com/categoryedukaro.svg",
          alt: "Edukaro logo",
        },
      ],
    },
  };
}


export default function RootLayout({ children }) {
  return (
    <html lang="en">
       <head>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1DBD6G8S0G"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-1DBD6G8S0G');
          `}
        </Script>
      </head>
      <body className="overflow-x-hidden">
        <ToastContainer />
        <Authprovider>
          <Navbar />
          <Popup/>
          {children}
          <Footer />
          <FooterLinks />
        </Authprovider>
        <div className="fixed bottom-4 left-4 z-50">
          <Link href="tel:+9557695360" aria-label="Phone">
            <button className="bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600">
              <FaPhoneAlt className="text-2xl " />
            </button>
          </Link>
        </div>
        <div className="fixed bottom-4 right-4 z-50">
          <Link href="https://wa.me/9557695360" aria-label="WhatsApp">
            <button className="bg-green-500 text-white p-[12px] rounded-full shadow-lg hover:bg-green-600">
              <FaWhatsapp className="md:text-[33px] text-3xl md:text-2xl" />
            </button>
          </Link>
        </div>
      </body>
    </html>
  );
}
