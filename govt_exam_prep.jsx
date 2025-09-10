



import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BookOpen, Trophy, Phone } from "lucide-react";

export default function GovtExamPrep() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 via-white to-yellow-50 text-gray-800">
      {/* Header */}
      <header className="bg-yellow-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-extrabold tracking-wide">GO FOR THE KILL</h1>
          <nav className="space-x-6">
            <a href="#hacks" className="hover:underline">Hacks</a>
            <a href="#strategies" className="hover:underline">Strategies</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative text-center py-20 bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <motion.h2
          className="text-5xl font-extrabold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Crack IBPS • SSC • Railways
        </motion.h2>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Learn secrets, hacks, and strategies directly from people who made it.
        </p>
        <Button size="lg" variant="secondary" className="rounded-2xl text-lg font-bold shadow-lg">
          Start Learning Now
        </Button>
      </section>

      {/* Hacks Section */}
      <section id="hacks" className="max-w-6xl mx-auto py-16 px-4 grid md:grid-cols-3 gap-8">
        <Card className="shadow-xl rounded-2xl hover:scale-105 transition-transform">
          <CardContent className="p-6 text-center">
            <BookOpen className="w-12 h-12 mx-auto text-yellow-600" />
            <h3 className="text-xl font-bold mt-4">Smart Study Hacks</h3>
            <p className="mt-2 text-gray-600">Focus on high-yield topics, use short notes, and apply smart elimination tricks to save time.</p>
          </CardContent>
        </Card>
        <Card className="shadow-xl rounded-2xl hover:scale-105 transition-transform">
          <CardContent className="p-6 text-center">
            <Trophy className="w-12 h-12 mx-auto text-yellow-600" />
            <h3 className="text-xl font-bold mt-4">Success Mindset</h3>
            <p className="mt-2 text-gray-600">Train your mind to stay disciplined, handle exam pressure, and go for consistent wins.</p>
          </CardContent>
        </Card>
        <Card className="shadow-xl rounded-2xl hover:scale-105 transition-transform">
          <CardContent className="p-6 text-center">
            <img src="https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=600&q=80" alt="Energetic student" className="rounded-xl mb-4 shadow" />
            <h3 className="text-xl font-bold">Real Strategies</h3>
            <p className="mt-2 text-gray-600">Learn directly from toppers who cracked exams and are now serving in reputed govt positions.</p>
          </CardContent>
        </Card>
      </section>

      {/* Strategies Section */}
      <section id="strategies" className="bg-yellow-50 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-6">Battle-Tested Strategies</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            From exam pattern decoding to time management, mock tests, and interview prep — everything you need to go for the kill.
          </p>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
            alt="Focused preparation"
            className="rounded-2xl mt-8 shadow-2xl mx-auto"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-gradient-to-r from-orange-500 to-yellow-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-4">Contact Mentor</h2>
          <p className="mb-6 text-lg">Guidance from someone who has been there and done that.</p>
          <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-6 max-w-md mx-auto">
            <Phone className="w-10 h-10 mx-auto text-yellow-600" />
            <h3 className="text-xl font-bold mt-4">Atulya Deepak</h3>
            <p className="text-gray-600">Assistant Manager, Indian Bank</p>
            <p className="text-lg font-semibold mt-2">📞 7976082629</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-yellow-700 text-white py-6 text-center text-sm">
        © {new Date().getFullYear()} GO FOR THE KILL. All rights reserved.
      </footer>
    </div>
  );
}
