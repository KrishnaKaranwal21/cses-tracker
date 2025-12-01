import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
    ChevronDown, 
    ChevronRight, 
    Flame, 
    FileText, 
    ExternalLink, 
    CheckCircle2, 
    Circle, 
    Clock, 
    Trophy,
    Target,
    Zap,
    BrainCircuit,
    Code2,
    Search,
    Download,
    Sun,
    Moon,
    Sparkles,
    MessageSquare,
    X,
    Send
} from 'lucide-react';

// --- CUSTOM CONFETTI UTILITY (Zero Dependency) ---
const triggerConfetti = () => {
    const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f97316', '#ec4899', '#fbbf24'];
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = Math.random() * 8 + 4 + 'px';
        particle.style.height = Math.random() * 8 + 4 + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        document.body.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 200 + 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.animate([
            { transform: 'translate(0,0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'cubic-bezier(0, .9, .57, 1)',
        }).onfinish = () => particle.remove();
    }
};

// --- STYLES GENERATOR ---
const getStyles = (theme) => `
/* --- RESET & BASE --- */
:root {
    --bg-dark: ${theme === 'dark' ? '#020617' : '#f8fafc'};
    --card-bg: ${theme === 'dark' ? 'rgba(30, 41, 59, 0.4)' : 'rgba(255, 255, 255, 0.7)'};
    --border-color: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'};
    --text-primary: ${theme === 'dark' ? '#e2e8f0' : '#1e293b'};
    --text-secondary: ${theme === 'dark' ? '#94a3b8' : '#64748b'};
    --input-bg: ${theme === 'dark' ? '#0f172a' : '#f1f5f9'};
    
    /* Brand Colors */
    --blue: #3b82f6;
    --emerald: #10b981;
    --purple: #8b5cf6;
    --orange: #f97316;
    --pink: #ec4899;
}

body {
    margin: 0;
    padding: 0;
    background-color: var(--bg-dark);
    color: var(--text-primary);
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
    transition: background-color 0.3s ease, color 0.3s ease;
}

/* --- SCROLLBAR --- */
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--bg-dark); }
::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: #475569; }

/* --- 3D ORBS --- */
.app-container { min-height: 100vh; position: relative; overflow-x: hidden; }
.content-wrapper { max-width: 1100px; margin: 0 auto; padding: 40px 20px; position: relative; z-index: 10; }

.floating-orb {
    position: fixed;
    width: 450px;
    height: 450px;
    border-radius: 50%;
    filter: blur(120px);
    opacity: ${theme === 'dark' ? '0.15' : '0.08'};
    pointer-events: none;
    z-index: 0;
    animation: orbFloat 18s infinite ease-in-out alternate;
}
.orb-1 { background: var(--blue); top: -150px; left: -120px; }
.orb-2 { background: var(--purple); bottom: -150px; right: -150px; animation-delay: 3s; }
.orb-3 { background: var(--emerald); top: 40%; left: 70%; animation-delay: 6s; }
@keyframes orbFloat {
    0% { transform: translate(0px, 0px) scale(1); }
    100% { transform: translate(80px, -80px) scale(1.3); }
}

/* --- HEADER --- */
.main-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; flex-wrap: wrap; gap: 20px; }
.header-left { display: flex; flex-direction: column; gap: 16px; }
.header-title { display: flex; align-items: center; gap: 16px; }
.header-title h1 {
    font-size: 2.5rem; font-weight: 800; margin: 0;
    background: linear-gradient(to right, #60a5fa, #34d399);
    -webkit-background-clip: text; color: transparent; line-height: 1.1;
}
.logo-box { padding: 10px; background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 12px; color: var(--blue); display: flex; align-items: center; justify-content: center; }

/* --- STATS GRID --- */
.stats-grid { display: flex; gap: 16px; flex-wrap: wrap; }
.stat-card {
    background: var(--card-bg); backdrop-filter: blur(10px);
    border: 1px solid var(--border-color); padding: 12px 20px;
    border-radius: 16px; display: flex; align-items: center; gap: 16px;
    min-width: 140px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.stat-text { display: flex; flex-direction: column; }
.stat-number { font-size: 1.25rem; font-weight: 700; line-height: 1; color: var(--text-primary); }
.stat-label { font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }

/* XP Bar */
.xp-container { width: 100px; }
.xp-bar-bg { width: 100%; height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; overflow: hidden; margin-top: 6px; }
.xp-bar-fill { height: 100%; background: linear-gradient(90deg, var(--purple), var(--pink)); transition: width 0.5s ease; }

/* --- TIERS --- */
.tier-section { margin-bottom: 60px; }
.tier-header { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 24px; padding-left: 8px; }
.tier-icon-box {
    padding: 12px; border-radius: 14px; color: white;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;
}
.tier-info h2 { font-size: 1.5rem; font-weight: 700; margin: 0 0 6px; color: var(--text-primary); }
.tier-info p { margin: 0; color: var(--text-secondary); font-size: 0.9rem; max-width: 600px; line-height: 1.5; border-left: 2px solid #334155; padding-left: 12px; }

/* Gradients */
.blue-gradient .tier-icon-box { background: linear-gradient(135deg, #3b82f6, #06b6d4); }
.emerald-gradient .tier-icon-box { background: linear-gradient(135deg, #10b981, #14b8a6); }
.purple-gradient .tier-icon-box { background: linear-gradient(135deg, #8b5cf6, #a855f7); }
.orange-gradient .tier-icon-box { background: linear-gradient(135deg, #f97316, #ef4444); }
.pink-gradient .tier-icon-box { background: linear-gradient(135deg, #ec4899, #f43f5e); }

/* --- NEON HOVER TOPIC CARD --- */
.topic-card {
    background: var(--card-bg); border: 1px solid var(--border-color);
    border-radius: 16px; margin-bottom: 16px; overflow: hidden;
    transition: all 0.2s ease; position: relative;
}
.neon-hover::after {
    content: ""; position: absolute; inset: 0; border-radius: inherit;
    box-shadow: 0 0 0 1px rgba(255,255,255,0.1); opacity: 0; transition: 0.3s; pointer-events: none;
}
.neon-hover:hover::after { box-shadow: 0 0 20px var(--blue); opacity: 0.2; }
.topic-header {
    width: 100%; display: flex; justify-content: space-between; align-items: center;
    padding: 20px 24px; background: none; border: none; color: inherit;
    cursor: pointer; text-align: left; outline: none;
}
.topic-info { display: flex; align-items: center; gap: 16px; flex: 1; }
.icon-box {
    padding: 8px; border-radius: 10px; background: var(--input-bg);
    color: var(--text-secondary); transition: all 0.3s; display: flex; align-items: center; justify-content: center;
}
.icon-box.active { color: white; }
.icon-box.active.blue { background: var(--blue); }
.icon-box.active.emerald { background: var(--emerald); }
.icon-box.active.purple { background: var(--purple); }
.icon-box.active.orange { background: var(--orange); }
.icon-box.active.pink { background: var(--pink); }

.topic-title { font-size: 1.1rem; font-weight: 600; color: var(--text-primary); }
.mini-progress-bar { width: 100px; height: 4px; background: #334155; border-radius: 2px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 2px; }
.progress-fill.blue { background: var(--blue); }
.progress-fill.emerald { background: var(--emerald); }
.progress-fill.purple { background: var(--purple); }
.progress-fill.orange { background: var(--orange); }
.progress-fill.pink { background: var(--pink); }

.stats-badge {
    display: flex; align-items: center; gap: 8px; background: rgba(0,0,0,0.2);
    padding: 6px 12px; border-radius: 8px; border: 1px solid var(--border-color);
    font-family: monospace; font-weight: 700; font-size: 0.85rem; color: var(--text-secondary);
}

/* --- PROBLEMS LIST --- */
.topic-content {
    max-height: 0; opacity: 0; overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    background: rgba(0, 0, 0, 0.1); border-top: 1px solid transparent;
}
.topic-content.expanded { max-height: 3000px; opacity: 1; border-top-color: var(--border-color); }

.problem-row { border-bottom: 1px solid var(--border-color); transition: background 0.2s; padding-left: 4px; }
.problem-row:hover { background: rgba(255,255,255,0.03); }

/* Heatmap Borders */
.difficulty-easy { border-left: 3px solid #4ade80; }
.difficulty-med { border-left: 3px solid #fbbf24; }
.difficulty-hard { border-left: 3px solid #ef4444; }

.problem-main { padding: 16px 20px; display: flex; align-items: center; gap: 16px; }
.problem-name { font-size: 0.95rem; font-weight: 500; margin: 0; color: var(--text-primary); transition: 0.2s; }
.problem-name.completed { color: var(--text-secondary); text-decoration: line-through; }

/* Controls */
.controls { display: flex; align-items: center; gap: 12px; margin-left: auto; }
.status-btn {
    display: flex; align-items: center; gap: 8px; padding: 6px 12px;
    border-radius: 8px; border: 1px solid transparent; background: transparent;
    cursor: pointer; font-size: 0.75rem; font-weight: 700; text-transform: uppercase;
    width: 110px; justify-content: center; transition: all 0.2s;
}
.status-todo { color: var(--text-secondary); border-color: #334155; background: rgba(30, 41, 59, 0.3); }
.status-doing { color: #fbbf24; border-color: rgba(251, 191, 36, 0.3); background: rgba(251, 191, 36, 0.1); }
.status-done { color: #34d399; border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.1); }
.icon-btn { padding: 8px; border-radius: 8px; border: none; background: transparent; color: var(--text-secondary); cursor: pointer; transition: 0.2s; display: flex; justify-content: center; align-items: center;}
.icon-btn:hover { color: var(--text-primary); background: rgba(255,255,255,0.05); }
.icon-btn.active { color: var(--blue); background: rgba(59, 130, 246, 0.1); }

/* Remarks */
.remarks-section { padding: 0 24px 16px 64px; animation: slideDown 0.2s ease-out; }
.remarks-input {
    width: 100%; background: var(--input-bg); border: 1px solid var(--border-color);
    border-radius: 8px; padding: 12px; color: var(--text-primary);
    font-family: monospace; font-size: 0.85rem; outline: none; transition: border-color 0.2s;
}
.remarks-input:focus { border-color: var(--blue); }

/* --- COMMAND PALETTE --- */
.cmd-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px);
    z-index: 100; display: flex; justify-content: center; padding-top: 15vh;
}
.cmd-modal {
    width: 600px; max-width: 90%; background: #0f172a; border: 1px solid #334155;
    border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); overflow: hidden;
    display: flex; flex-direction: column; max-height: 60vh;
}
.cmd-header { padding: 16px; border-bottom: 1px solid #334155; display: flex; align-items: center; gap: 12px; }
.cmd-input {
    background: transparent; border: none; color: white; font-size: 1.1rem; width: 100%; outline: none;
}
.cmd-list { overflow-y: auto; padding: 8px; }
.cmd-item {
    padding: 12px 16px; border-radius: 6px; color: #cbd5e1; cursor: pointer;
    display: flex; justify-content: space-between; align-items: center;
}
.cmd-item:hover, .cmd-item.selected { background: #3b82f6; color: white; }
.cmd-shortcut { font-size: 0.8rem; opacity: 0.7; border: 1px solid currentColor; padding: 2px 6px; border-radius: 4px; }

/* --- AI ASSISTANT --- */
.ai-fab {
    position: fixed; bottom: 30px; right: 30px; width: 56px; height: 56px;
    background: var(--blue); border-radius: 50%; display: flex; align-items: center;
    justify-content: center; color: white; cursor: pointer;
    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4); z-index: 90; transition: transform 0.2s;
}
.ai-fab:hover { transform: scale(1.1) rotate(5deg); }
.ai-window {
    position: fixed; bottom: 100px; right: 30px; width: 350px; height: 450px;
    background: #0f172a; border: 1px solid #334155; border-radius: 16px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.5); z-index: 90; display: flex; flex-direction: column; overflow: hidden;
}
.ai-header { padding: 16px; background: #1e293b; border-bottom: 1px solid #334155; display: flex; justify-content: space-between; align-items: center; }
.ai-messages { flex: 1; padding: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
.ai-msg { padding: 10px 14px; border-radius: 12px; font-size: 0.9rem; line-height: 1.4; max-width: 85%; }
.ai-msg.bot { background: #334155; color: #e2e8f0; align-self: flex-start; border-bottom-left-radius: 2px; }
.ai-msg.user { background: var(--blue); color: white; align-self: flex-end; border-bottom-right-radius: 2px; }
.ai-input-area { padding: 12px; border-top: 1px solid #334155; display: flex; gap: 8px; }
.ai-input {
    flex: 1; background: #1e293b; border: 1px solid #334155; padding: 8px 12px;
    border-radius: 20px; color: white; outline: none; font-size: 0.9rem;
}

/* Animations */
@keyframes slideDown { from { transform: translateY(-10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
@keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.animate-slide-up { animation: slideUp 0.6s ease-out forwards; opacity: 0; }
.animate-slide-up:nth-child(1) { animation-delay: 0.1s; }
.animate-slide-up:nth-child(2) { animation-delay: 0.2s; }
.animate-slide-up:nth-child(3) { animation-delay: 0.3s; }
.animate-slide-up:nth-child(4) { animation-delay: 0.4s; }
.animate-slide-up:nth-child(5) { animation-delay: 0.5s; }

.main-footer { text-align: center; margin-top: 60px; padding-top: 20px; border-top: 1px solid var(--border-color); color: var(--text-secondary); font-size: 0.85rem; }
`;

// --- DATA CONSTANTS ---
const TIERS = [
    { id: 1, name: "Tier 1: The Essentials", description: "Logic, Sorting, Searching & Bitwise. The foundation.", icon: Code2, theme: "blue", topics: ["Introductory Problems", "Sorting and Searching", "Sliding Window Problems", "Bitwise Operations"] },
    { id: 2, name: "Tier 2: Core Algorithms", description: "DP, Graphs, and Trees. Critical for interviews.", icon: BrainCircuit, theme: "emerald", topics: ["Dynamic Programming", "Graph Algorithms", "Tree Algorithms"] },
    { id: 3, name: "Tier 3: Advanced Structures", description: "Range Queries, Math, Strings. Competitive focus.", icon: Zap, theme: "purple", topics: ["Range Queries", "Mathematics", "String Algorithms"] },
    { id: 4, name: "Tier 4: Specialized", description: "Geometry, Games, and Interactive problems.", icon: Target, theme: "orange", topics: ["Geometry", "Interactive Problems", "Construction Problems", "Counting Problems"] },
    { id: 5, name: "Tier 5: Grandmaster", description: "Extremely complex optimizations and niche graph theory.", icon: Trophy, theme: "pink", topics: ["Advanced Techniques", "Advanced Graph Problems", "Additional Problems I", "Additional Problems II"] }
];

const PROBLEM_DATA = {
    "Introductory Problems": ["Weird Algorithm", "Missing Number", "Repetitions", "Increasing Array", "Permutations", "Number Spiral", "Two Knights", "Two Sets", "Bit Strings", "Trailing Zeros", "Coin Piles", "Palindrome Reorder", "Gray Code", "Tower of Hanoi", "Creating Strings", "Apple Division", "Chessboard and Queens", "Raab Game I", "Mex Grid Construction", "Knight Moves Grid", "Grid Coloring I", "Digit Queries", "String Reorder", "Grid Path Description"],
    "Sorting and Searching": ["Distinct Numbers", "Apartments", "Ferris Wheel", "Concert Tickets", "Restaurant Customers", "Movie Festival", "Sum of Two Values", "Maximum Subarray Sum", "Stick Lengths", "Missing Coin Sum", "Collecting Numbers", "Collecting Numbers II", "Playlist", "Towers", "Traffic Lights", "Distinct Values Subarrays", "Distinct Values Subsequences", "Josephus Problem I", "Josephus Problem II", "Nested Ranges Check", "Nested Ranges Count", "Room Allocation", "Factory Machines", "Tasks and Deadlines", "Reading Books", "Sum of Three Values", "Sum of Four Values", "Nearest Smaller Values", "Subarray Sums I", "Subarray Sums II", "Subarray Divisibility", "Distinct Values Subarrays II", "Array Division", "Movie Festival II", "Maximum Subarray Sum II"],
    "Dynamic Programming": ["Dice Combinations", "Minimizing Coins", "Coin Combinations I", "Coin Combinations II", "Removing Digits", "Grid Paths I", "Book Shop", "Array Description", "Counting Towers", "Edit Distance", "Longest Common Subsequence", "Rectangle Cutting", "Minimal Grid Path", "Money Sums", "Removal Game", "Two Sets II", "Mountain Range", "Increasing Subsequence", "Projects", "Elevator Rides", "Counting Tilings", "Counting Numbers", "Increasing Subsequence II"],
    "Graph Algorithms": ["Counting Rooms", "Labyrinth", "Building Roads", "Message Route", "Building Teams", "Round Trip", "Monsters", "Shortest Routes I", "Shortest Routes II", "High Score", "Flight Discount", "Cycle Finding", "Flight Routes", "Round Trip II", "Course Schedule", "Longest Flight Route", "Game Routes", "Investigation", "Planets Queries I", "Planets Queries II", "Planets Cycles", "Road Reparation", "Road Construction", "Flight Routes Check", "Planets and Kingdoms", "Giant Pizza", "Coin Collector", "Mail Delivery", "De Bruijn Sequence", "Teleporters Path", "Hamiltonian Flights", "Knight's Tour", "Download Speed", "Police Chase", "School Dance", "Distinct Routes"],
    "Range Queries": ["Static Range Sum Queries", "Static Range Minimum Queries", "Dynamic Range Sum Queries", "Dynamic Range Minimum Queries", "Range Xor Queries", "Range Update Queries", "Forest Queries", "Hotel Queries", "List Removals", "Salary Queries", "Prefix Sum Queries", "Pizzeria Queries", "Visible Buildings Queries", "Range Interval Queries", "Subarray Sum Queries", "Subarray Sum Queries II", "Distinct Values Queries", "Distinct Values Queries II", "Increasing Array Queries", "Movie Festival Queries", "Forest Queries II", "Range Updates and Sums", "Polynomial Queries", "Range Queries and Copies", "Missing Coin Sum Queries"],
    "Tree Algorithms": ["Subordinates", "Tree Matching", "Tree Diameter", "Tree Distances I", "Tree Distances II", "Company Queries I", "Company Queries II", "Distance Queries", "Counting Paths", "Subtree Queries", "Path Queries", "Path Queries II", "Distinct Colors", "Finding a Centroid", "Fixed-Length Paths I", "Fixed-Length Paths II"],
    "Mathematics": ["Josephus Queries", "Exponentiation", "Exponentiation II", "Counting Divisors", "Common Divisors", "Sum of Divisors", "Divisor Analysis", "Prime Multiples", "Counting Coprime Pairs", "Next Prime", "Binomial Coefficients", "Creating Strings II", "Distributing Apples", "Christmas Party", "Permutation Order", "Permutation Rounds", "Bracket Sequences I", "Bracket Sequences II", "Counting Necklaces", "Counting Grids", "Fibonacci Numbers", "Throwing Dice", "Graph Paths I", "Graph Paths II", "System of Linear Equations", "Sum of Four Squares", "Triangle Number Sums", "Dice Probability", "Moving Robots", "Candy Lottery", "Inversion Probability", "Stick Game", "Nim Game I", "Nim Game II", "Stair Game", "Grundy's Game", "Another Game"],
    "String Algorithms": ["Word Combinations", "String Matching", "Finding Borders", "Finding Periods", "Minimal Rotation", "Longest Palindrome", "All Palindromes", "Required Substring", "Palindrome Queries", "Finding Patterns", "Counting Patterns", "Pattern Positions", "Distinct Substrings", "Distinct Subsequences", "Repeating Substring", "String Functions", "Inverse Suffix Array", "String Transform", "Substring Order I", "Substring Order II", "Substring Distribution"],
    "Geometry": ["Point Location Test", "Line Segment Intersection", "Polygon Area", "Point in Polygon", "Polygon Lattice Points", "Minimum Euclidean Distance", "Convex Hull", "Maximum Manhattan Distances", "All Manhattan Distances", "Intersection Points", "Line Segments Trace I", "Line Segments Trace II", "Lines and Queries I", "Lines and Queries II", "Area of Rectangles", "Robot Path"],
    "Advanced Techniques": ["Meet in the Middle", "Hamming Distance", "Corner Subgrid Check", "Corner Subgrid Count", "Reachable Nodes", "Reachability Queries", "Cut and Paste", "Substring Reversals", "Reversals and Sums", "Necessary Roads", "Necessary Cities", "Eulerian Subgraphs", "Monster Game I", "Monster Game II", "Subarray Squares", "Houses and Schools", "Knuth Division", "Apples and Bananas", "One Bit Positions", "Signal Processing", "New Roads Queries", "Dynamic Connectivity", "Parcel Delivery", "Task Assignment", "Distinct Routes II"],
    "Sliding Window Problems": ["Sliding Window Sum", "Sliding Window Minimum", "Sliding Window Xor", "Sliding Window Or", "Sliding Window Distinct Values", "Sliding Window Mode", "Sliding Window Mex", "Sliding Window Median", "Sliding Window Cost", "Sliding Window Inversions", "Sliding Window Advertisement"],
    "Interactive Problems": ["Hidden Integer", "Hidden Permutation", "K-th Highest Score", "Permuted Binary Strings", "Colored Chairs", "Inversion Sorting"],
    "Bitwise Operations": ["Counting Bits", "Maximum Xor Subarray", "Maximum Xor Subset", "Number of Subset Xors", "K Subset Xors", "All Subarray Xors", "Xor Pyramid Peak", "Xor Pyramid Diagonal", "Xor Pyramid Row", "SOS Bit Problem", "And Subset Count"],
    "Construction Problems": ["Inverse Inversions", "Monotone Subsequences", "Third Permutation", "Permutation Prime Sums", "Chess Tournament", "Distinct Sums Grid", "Filling Trominos", "Grid Path Construction"],
    "Advanced Graph Problems": ["Nearest Shops", "Prüfer Code", "Tree Traversals", "Course Schedule II", "Acyclic Graph Edges", "Strongly Connected Edges", "Even Outdegree Edges", "Graph Girth", "Fixed Length Walk Queries", "Transfer Speeds Sum", "MST Edge Check", "MST Edge Set Check", "MST Edge Cost", "Network Breakdown", "Tree Coin Collecting I", "Tree Coin Collecting II", "Tree Isomorphism I", "Tree Isomorphism II", "Flight Route Requests", "Critical Cities", "Visiting Cities", "Graph Coloring", "Bus Companies", "Split into Two Paths", "Network Renovation", "Forbidden Cities", "Creating Offices", "New Flight Routes"],
    "Counting Problems": ["Filled Subgrid Count I", "Filled Subgrid Count II", "All Letter Subgrid Count I", "All Letter Subgrid Count II", "Border Subgrid Count I", "Border Subgrid Count II", "Raab Game II", "Empty String", "Permutation Inversions", "Counting Bishops", "Counting Sequences", "Grid Paths II", "Counting Permutations", "Grid Completion", "Counting Reorders", "Tournament Graph Distribution", "Collecting Numbers Distribution", "Functional Graph Distribution"],
    "Additional Problems I": ["Shortest Subsequence", "Distinct Values Sum", "Distinct Values Splits", "Swap Game", "Beautiful Permutation II", "Multiplication Table", "Bubble Sort Rounds I", "Bubble Sort Rounds II", "Nearest Campsites I", "Nearest Campsites II", "Advertisement", "Special Substrings", "Counting LCM Arrays", "Square Subsets", "Subarray Sum Constraints", "Water Containers Moves", "Water Containers Queries", "Stack Weights", "Maximum Average Subarrays", "Subsets with Fixed Average", "Two Array Average", "Pyramid Array", "Permutation Subsequence", "Bit Inversions", "Writing Numbers", "Letter Pair Move Game", "Maximum Building I", "Sorting Methods", "Cyclic Array", "List of Sums"],
    "Additional Problems II": ["Bouncing Ball Steps", "Bouncing Ball Cycle", "Knight Moves Queries", "K Subset Sums I", "K Subset Sums II", "Increasing Array II", "Food Division", "Swap Round Sorting", "Binary Subsequences", "School Excursion", "Coin Grid", "Grid Coloring II", "Programmers and Artists", "Removing Digits II", "Coin Arrangement", "Replace with Difference", "Grid Puzzle I", "Grid Puzzle II", "Bit Substrings", "Reversal Sorting", "Book Shop II", "GCD Subsets", "Minimum Cost Pairs", "Same Sum Subsets", "Mex Grid Queries", "Maximum Building II", "Stick Divisions", "Stick Difference", "Coding Company", "Two Stacks Sorting"]
};

const HIGH_PRIORITY = new Set([
    "Weird Algorithm", "Missing Number", "Repetitions", "Increasing Array", "Permutations", "Two Sets", "Apple Division", "Chessboard and Queens",
    "Distinct Numbers", "Apartments", "Ferris Wheel", "Concert Tickets", "Movie Festival", "Sum of Two Values", "Maximum Subarray Sum",
    "Dice Combinations", "Minimizing Coins", "Grid Paths I", "Book Shop", "Edit Distance", "Increasing Subsequence",
    "Counting Rooms", "Labyrinth", "Building Roads", "Message Route", "Shortest Routes I", "Course Schedule"
]);

// --- SUB-COMPONENTS ---

const CommandPalette = ({ isOpen, onClose, problems, onSelect }) => {
    const [search, setSearch] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 50);
            setSearch("");
        }
    }, [isOpen]);

    const filtered = useMemo(() => {
        if (!search) return [];
        return Object.entries(problems).flatMap(([topic, list]) => 
            list.filter(p => p.toLowerCase().includes(search.toLowerCase()))
                .map(p => ({ name: p, topic }))
        ).slice(0, 8);
    }, [search, problems]);

    if (!isOpen) return null;

    return (
        <div className="cmd-overlay" onClick={onClose}>
            <div className="cmd-modal" onClick={e => e.stopPropagation()}>
                <div className="cmd-header">
                    <Search size={20} color="#94a3b8" />
                    <input 
                        ref={inputRef}
                        className="cmd-input"
                        placeholder="Search problems..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    <div className="cmd-shortcut">ESC</div>
                </div>
                <div className="cmd-list">
                    {filtered.length === 0 && search && (
                        <div style={{padding: 20, textAlign: 'center', color: '#64748b'}}>No results found</div>
                    )}
                    {filtered.map((item, i) => (
                        <div key={i} className="cmd-item" onClick={() => onSelect(item.name)}>
                            <span>{item.name}</span>
                            <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>{item.topic}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const AiAssistant = ({ isOpen, toggle }) => {
    const [msgs, setMsgs] = useState([{ role: 'bot', text: "Hi! I'm your CSES Algo Assistant. Stuck on a problem? Ask me for a hint!" }]);
    const [input, setInput] = useState("");
    const endRef = useRef(null);

    const send = () => {
        if (!input.trim()) return;
        const userMsg = input;
        setMsgs(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput("");
        
        setTimeout(() => {
            const botResponses = [
                "Have you checked edge cases like N=0 or N=1?",
                "This looks like a Dynamic Programming problem. Try defining state[i].",
                "Constraint check: Is N up to 2*10^5? You likely need O(N log N).",
                "Try sorting the array first, it often simplifies greedy approaches.",
                "Have you considered using a Map to store frequencies?"
            ];
            const reply = botResponses[Math.floor(Math.random() * botResponses.length)];
            setMsgs(prev => [...prev, { role: 'bot', text: reply }]);
        }, 1000);
    };

    useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [msgs]);

    return (
        <>
            <div className="ai-fab" onClick={toggle}>
                {isOpen ? <X size={24} /> : <Sparkles size={24} />}
            </div>
            {isOpen && (
                <div className="ai-window">
                    <div className="ai-header">
                        <span style={{ fontWeight: 600, color: 'white', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <BrainCircuit size={18} color="#3b82f6"/> AlgoBot
                        </span>
                    </div>
                    <div className="ai-messages">
                        {msgs.map((m, i) => (
                            <div key={i} className={`ai-msg ${m.role}`}>{m.text}</div>
                        ))}
                        <div ref={endRef}></div>
                    </div>
                    <div className="ai-input-area">
                        <input 
                            className="ai-input" 
                            placeholder="Ask for a hint..." 
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && send()}
                        />
                        <button className="icon-btn active" onClick={send}><Send size={16}/></button>
                    </div>
                </div>
            )}
        </>
    );
};

const TopicSection = ({ topic, problems, isExpanded, onToggle, progress, updateProblem, theme }) => {
    const topicStats = problems.reduce((acc, p) => {
        acc.total++;
        if (progress[p]?.status === 'done') acc.done++;
        return acc;
    }, { total: 0, done: 0 });

    const completionPercent = Math.round((topicStats.done / topicStats.total) * 100) || 0;

    return (
        <div className={`topic-card neon-hover`}>
            <button onClick={onToggle} className="topic-header">
                <div className="topic-info">
                    <div className={`icon-box ${isExpanded ? `active ${theme}` : ''}`}>
                        {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                    </div>
                    <div className="text-content">
                        <span className="topic-title">{topic}</span>
                        {!isExpanded && (
                            <div className="mini-progress-bar">
                                <div className={`progress-fill ${theme}`} style={{ width: `${completionPercent}%` }}></div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="stats-badge">
                    <Trophy size={14} color={topicStats.done === topicStats.total ? "#fbbf24" : "currentColor"} />
                    <span>{topicStats.done} / {topicStats.total}</span>
                </div>
            </button>
            <div className={`topic-content ${isExpanded ? 'expanded' : ''}`}>
                <div className="problem-list">
                    {problems.map(problem => (
                        <ProblemRow 
                            key={problem}
                            name={problem}
                            data={progress[problem] || { status: 'todo', remarks: '' }}
                            onUpdate={(field, val) => updateProblem(problem, field, val)}
                            isHighPriority={HIGH_PRIORITY.has(problem)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

const ProblemRow = ({ name, data, onUpdate, isHighPriority }) => {
    const [showRemarks, setShowRemarks] = useState(false);
    const statusConfig = {
        todo: { label: "To Do", icon: Circle, className: "status-todo" },
        doing: { label: "Doing", icon: Clock, className: "status-doing" },
        done: { label: "Solved", icon: CheckCircle2, className: "status-done" }
    };
    const currentStatus = statusConfig[data.status] || statusConfig.todo;
    const StatusIcon = currentStatus.icon;

    // Heatmap logic: High Priority = Hard, Short name < 15 chars = Easy, else Med
    const difficultyClass = isHighPriority ? "difficulty-hard" : name.length < 15 ? "difficulty-easy" : "difficulty-med";

    return (
        <div className={`problem-row ${difficultyClass}`}>
            <div className="problem-main">
                {isHighPriority && <Flame size={16} color="#f97316" />}
                <div className="problem-name-container" style={{ flex: 1 }}>
                    <h3 className={`problem-name ${data.status === 'done' ? 'completed' : ''}`}>{name}</h3>
                </div>
                <div className="controls">
                    <button
                        onClick={() => {
                            const next = { 'todo': 'doing', 'doing': 'done', 'done': 'todo' };
                            onUpdate('status', next[data.status]);
                        }}
                        className={`status-btn ${currentStatus.className}`}
                    >
                        <StatusIcon size={14} strokeWidth={2.5} />
                        <span>{currentStatus.label}</span>
                    </button>
                    <button onClick={() => setShowRemarks(!showRemarks)} className={`icon-btn ${data.remarks ? 'active' : ''}`}>
                        <FileText size={16} />
                    </button>
                    <a 
                        href={`https://cses.fi/problemset/`} 
                        target="_blank" rel="noopener noreferrer" className="icon-btn"
                        onClick={(e) => {
                            e.preventDefault();
                            window.open(`https://google.com/search?q=CSES+${name}`, '_blank');
                        }}
                    >
                        <ExternalLink size={16} />
                    </a>
                </div>
            </div>
            {showRemarks && (
                <div className="remarks-section">
                    <textarea
                        className="remarks-input"
                        placeholder={`> Notes for ${name}...`}
                        value={data.remarks}
                        onChange={(e) => onUpdate('remarks', e.target.value)}
                        spellCheck={false}
                    />
                </div>
            )}
        </div>
    );
};

export default function App() {
    // --- STATE ---
    const [progress, setProgress] = useState(() => {
        try { return JSON.parse(localStorage.getItem("cses-progress-v1")) || {}; } catch { return {}; }
    });
    const [expandedTopics, setExpandedTopics] = useState({ "Introductory Problems": true });
    const [theme, setTheme] = useState("dark");
    const [isCmdOpen, setIsCmdOpen] = useState(false);
    const [isAiOpen, setIsAiOpen] = useState(false);
    const [streakData, setStreakData] = useState(() => {
        try { return JSON.parse(localStorage.getItem("cses-streak")) || { streak: 0, lastDay: null }; } catch { return { streak: 0, lastDay: null }; }
    });

    // --- EFFECT: Styles & Theme ---
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.innerText = getStyles(theme);
        document.head.appendChild(styleSheet);
        return () => document.head.removeChild(styleSheet);
    }, [theme]);

    // --- EFFECT: LocalStorage Save ---
    useEffect(() => {
        localStorage.setItem("cses-progress-v1", JSON.stringify(progress));
    }, [progress]);

    // --- EFFECT: Command Palette Shortcut ---
    useEffect(() => {
        const handleDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setIsCmdOpen(prev => !prev);
            }
            if (e.key === 'Escape') setIsCmdOpen(false);
        };
        window.addEventListener('keydown', handleDown);
        return () => window.removeEventListener('keydown', handleDown);
    }, []);

    // --- LOGIC: Stats & XP ---
    const stats = useMemo(() => {
        let total = 0, done = 0;
        Object.values(PROBLEM_DATA).forEach(list => list.forEach(p => {
            total++;
            if (progress[p]?.status === 'done') done++;
        }));
        return { total, done, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
    }, [progress]);

    const xpData = useMemo(() => {
        let xp = 0;
        Object.values(progress).forEach(p => {
            if (p.status === 'done') xp += 50;
            if (p.status === 'doing') xp += 10;
        });
        
        // CHANGE 1: Start from Level 0 (Removed "1 +")
        const level = Math.floor(xp / 1000); 
        
        const currentLevelProgress = xp % 1000;
        const percent = (currentLevelProgress / 1000) * 100;
        return { xp, level, percent };
    }, [progress]);
    // --- ACTION: Update Problem ---
    const updateProblem = (name, field, value) => {
        // Trigger Confetti if solved
        if (field === 'status' && value === 'done') {
            triggerConfetti();
            // Update Streak logic
            const today = new Date().toDateString();
            if (streakData.lastDay !== today) {
                const newStreak = { streak: streakData.streak + 1, lastDay: today };
                setStreakData(newStreak);
                localStorage.setItem("cses-streak", JSON.stringify(newStreak));
            }
        }
        setProgress(prev => ({ ...prev, [name]: { ...prev[name], [field]: value } }));
    };

    const handleExport = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(progress));
        const anchor = document.createElement('a');
        anchor.setAttribute("href", dataStr);
        anchor.setAttribute("download", "cses_progress.json");
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
    };

    const toggleTopic = (topic) => setExpandedTopics(prev => ({ ...prev, [topic]: !prev[topic] }));

    return (
        <div className="app-container">
            {/* 3D Orbs */}
            <div className="floating-orb orb-1"></div>
            <div className="floating-orb orb-2"></div>
            <div className="floating-orb orb-3"></div>

            <CommandPalette 
                isOpen={isCmdOpen} 
                onClose={() => setIsCmdOpen(false)} 
                problems={PROBLEM_DATA}
                onSelect={(name) => {
                    console.log("Navigating to", name); // In a real app, scroll to ID
                    setIsCmdOpen(false);
                }}
            />

            <AiAssistant isOpen={isAiOpen} toggle={() => setIsAiOpen(!isAiOpen)} />

            <div className="content-wrapper">
                {/* Header */}
                <header className="main-header">
                    <div className="header-left">
                        <div className="header-title">
                            <div className="logo-box"><Code2 size={28} /></div>
                            <div>
                                <h1>CSES Tracker</h1>
                                <p>Master Algorithms. Level {xpData.level}</p>
                            </div>
                        </div>
                        {/* XP Bar */}
                        <div className="xp-container">
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
                                <span>XP {xpData.xp}</span>
                                <span>Lvl {xpData.level +1}</span>
                            </div>
                            <div className="xp-bar-bg">
                                <div className="xp-bar-fill" style={{ width: `${xpData.percent}%` }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <Zap size={20} color="#fbbf24" />
                            <div className="stat-text">
                                <div className="stat-number">{streakData.streak}</div>
                                <div className="stat-label">Day Streak</div>
                            </div>
                        </div>
                      <div className="stat-card">
                          <CheckCircle2 size={20} color="#10b981" />
                          <div className="stat-text">
                              {/* CHANGE THIS LINE BELOW */}
                              <div className="stat-number">{stats.done} / {stats.total}</div>
                                <div className="stat-label">Solved</div>
                            </div>
                        </div>
                                                
                        {/* Actions */}
                        <div style={{ display: 'flex', gap: 8, flexDirection: 'column' }}>
                            <div style={{ display: 'flex', gap: 8 }}>
                                <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle Theme">
                                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                                </button>
                                <button className="icon-btn" onClick={handleExport} title="Export JSON">
                                    <Download size={20} />
                                </button>
                            </div>
                            <div style={{fontSize: '0.7rem', color: '#64748b', textAlign: 'center'}}>CTRL+K to search</div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="tiers-container">
                    {TIERS.map((tier) => {
                        const TierIcon = tier.icon;
                        return (
                            <div key={tier.id} className="tier-section animate-slide-up">
                                <div className={`tier-header ${tier.theme}-gradient`}>
                                    <div className="tier-icon-box"><TierIcon size={24} /></div>
                                    <div className="tier-info">
                                        <h2>{tier.name}</h2>
                                        <p>{tier.description}</p>
                                    </div>
                                </div>
                                
                                <div className="tier-topics">
                                    {tier.topics.map(topic => (
                                        <TopicSection 
                                            key={topic}
                                            topic={topic}
                                            problems={PROBLEM_DATA[topic]}
                                            isExpanded={expandedTopics[topic]}
                                            onToggle={() => toggleTopic(topic)}
                                            progress={progress}
                                            updateProblem={updateProblem}
                                            theme={tier.theme}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </main>

                <footer className="main-footer">
                    <p>Progress saved locally. Built with React & Lucide.</p>
                </footer>
            </div>
        </div>
    );
}