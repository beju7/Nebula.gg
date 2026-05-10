"use client";

import { motion } from "framer-motion";

const cases = [
  {
    name: "RAIN CASE",
    price: "$12.99",
  },
  {
    name: "NEON CASE",
    price: "$29.99",
  },
  {
    name: "VOID CASE",
    price: "$99.99",
  },
];

export default function Home() {
  return (
    <main className="bg-[#06070B] text-white min-h-screen overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <h1 className="text-2xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            NEBULA.GG
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-zinc-300">
            <button>Cases</button>
            <button>Battles</button>
            <button>Upgrader</button>
            <button>Rewards
