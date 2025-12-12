import React from 'react';
import { Award, CheckCircle, Baby, Heart, Shield, Activity, Droplets, BookOpen, UserCheck, Stethoscope, Briefcase, GraduationCap, Zap, Thermometer } from 'lucide-react';
import { Venue, Partner, TrainingCourse, SwimLevel } from './types';

// Google Sheet Data Sources
export const GOOGLE_SHEET_URLS = {
  careers: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR9fPNlDQFkjhRYA2hC-zipM-KkIzzBdAx7W7wwA9mxSN0rqSQWBl4-mXNNsFzwndP4NhOyMpSA4FAx/pub?output=csv",
  policies: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR3Y29_QWxpPm1r9tKLeVBZfIptVgN_3ozw1aLEZofSiR-og3xp8Onhost97qSvx_TAAO7LnIhTcEX5/pub?output=csv",
  blog: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSK-A3_QhF1ww9uZdEUt21zGZ5xRUlDMRdUx0itUVxJqCiMHfBNTf0pct9sESmmVcFrYGFQ2C3ejDpV/pub?output=csv"
};

// Asset Paths - Pointing to LOCAL files in the /public folder
// UPDATED: Bumped to v=3 to force cache refresh
export const ASSETS = {
  logo: "/logo.png?v=3",
  team: {
    david: "/david-westbrook.jpg?v=3",
    oliver: "/Oliver-Lee.jpg?v=3",      // Capital O, L
    steph: "/Steph-Westbrook.jpg?v=3",  // Capital S, W
    jacob: "/Jacob-Smith.jpg?v=3",      // Capital J, S
    stuart: "/Stuart Mcleod.jpg?v=3"    // Space, Capital S, M
  },
  swimIcons: {
    // Mapped cartoons to the real photos provided
    starfish: "/Starfish.jpg?v=3",
    duck: "/Ducklings.jpg?v=3",
    turtle: "/Turtles.jpg?v=3",
    jellyfish: "/Jellyfish.jpg?v=3",
    dolphin: "/Dolphin.jpg?v=3",
    orca: "/Orca.jpg?v=3"
  }
};

export const PARTNERS: Partner[] = [
  { name: "STAr Approved Training Centre", src: "/STAr-Approved-Training-Centre.png?v=3" },
  { name: "ATC", src: "/atc-Logo.png?v=3" }, // Lowercase atc, capital L
  { name: "Swim Star", src: "/swimstar right 2 (1).png?v=3" }, // Spaces and brackets
  { name: "Level Water", src: "/roundel_level_water_2024_CMYK_yellow.png?v=3" },
  { name: "STA Mark", src: "/STA-mark-logo.png?v=3" },
  { name: "STA", src: "/STA-Logo.jpg?v=3" },
  { name: "Focus Awards", src: "/Focusaward.png?v=3" },
];

export const VENUES: Venue[] = [
  {
    name: "Starfish Hydrotherapy Pool",
    location: "Chippenham",
    address: "Silverwood School - Chippenham Campus, Malmesbury Road, Chippenham, Wiltshire, SN15 1QF",
    availability: "Mon-Sat: 9am-7pm",
    image: "/Starfish-Hydro.jpg?v=3", // Capital S, H
    phone: "01249 735366",
    email: "Starfish@neptuneaquatics.co.uk",
    description: "Our 8x8 meter hydrotherapy pool, heated to a comfortable 33°C, is the perfect place to relax, rehabilitate, and stay active.",
    features: ["Hydrotherapy Sessions", "Aquatic Fitness Classes", "Family Swim Sessions"],
    accessibility: "Fully accessible with level access from carpark, sloping steps, handrails, and overhead hoists.",
    bookingUrl: "https://example.com/iframe-placeholder",
    isSwimSchool: true,
    gallery: ["/Starfish-1.JPG", "/Starfish-2.JPG", "/Starfish-3.JPG", "/Starfish-4.jpg", "/Starfish-5.JPG"]
  },
  {
    name: "Seahorse Hydrotherapy Pool",
    location: "Trowbridge",
    address: "Silverwood School - Trowbridge Campus, Ashton Street, Trowbridge, Wiltshire, BA14 7EB",
    availability: "Tue-Fri: 10am-6pm",
    image: "/Seahorse-Hydro.jpg?v=3", // Capital S, H
    phone: "01225 300404",
    email: "Seahorse@neptuneaquatics.co.uk",
    description: "A warm and welcoming hydrotherapy pool designed for comfort and accessibility.",
    features: ["Hydrotherapy Sessions", "Aquatic Fitness Classes", "Family Swim Sessions"],
    accessibility: "Fully accessible facilities designed for ease of use.",
    bookingUrl: "https://example.com/iframe-placeholder",
    isSwimSchool: true,
    gallery: ["/Seahorse-1.jpg", "/Seahorse-2.jpg", "/Seahorse-3.jpg", "/Seahorse-4.jpg", "/Seahorse-5.jpg", "/Seahorse-6.jpg"]
  },
  {
    name: "Octopus Hydrotherapy Pool",
    location: "Devizes",
    address: "Silverwood School - Rowde Campus, Rowde, Devizes, SN10 2QQ",
    availability: "Mon-Sun: 9am-8pm",
    image: "/Octopus-Hydro.jpg?v=3", // Capital O, H
    phone: "01380 711715",
    email: "Octopus@neptuneaquatics.co.uk",
    description: "Our 8x7 meter hydrotherapy pool, heated to a comfortable 33°C, perfect for relaxation and rehabilitation.",
    features: ["Hydrotherapy Sessions", "Aquatic Fitness Classes", "Family Swim Sessions"],
    accessibility: "Level access from carpark, sloping steps, handrails, and overhead hoists.",
    bookingUrl: "https://example.com/iframe-placeholder",
    isSwimSchool: true,
    gallery: ["/Octopus-1.jpg", "/Octopus-2.jpg"] // HEIC omitted
  },
  {
    name: "Stourview Hydrotherapy Pool",
    location: "Dorset",
    address: "Stour View Close, Sturminster Newton, Dorset, DT10 1JF",
    availability: "Mon-Sun: 9am-8pm",
    image: "/Stoiurview Hydro.jpg?v=3", // Kept USER TYPO "Stoiurview" to match file
    phone: "01258 920020",
    email: "Stourview@neptuneaquatics.co.uk",
    description: "Our 8x3 meter hydrotherapy pool, heated to a comfortable 33°C.",
    features: ["Hydrotherapy Sessions", "Aquatic Fitness Classes", "Family and Friends Pool Hire"],
    accessibility: "Level access from carpark, pool ladder, overhead hoist, and accessible changing rooms.",
    bookingUrl: "https://example.com/iframe-placeholder",
    isSwimSchool: false,
    gallery: ["/Stourview 1.jpg", "/Stourview 2.jpg", "/Stourview 3.jpg", "/Stourview 4.jpg"]
  },
  {
    name: "First Step Swim School",
    location: "Corsham",
    address: "Leafield Industrial Estate, 19, Leafield Way, Corsham SN13 9SW",
    image: "/First-Step-Gym.jpg?v=3",
    isSwimSchool: true,
    description: "Dedicated swim school facility.",
    features: ["Learn to Swim", "Private Lessons"],
    accessibility: "Accessible changing.",
    bookingUrl: "https://example.com/iframe-placeholder",
    gallery: []
  },
  {
    name: "Stonar School Pool",
    location: "Melksham",
    address: "Stonar School, Cottles Park, Atworth, Melksham SN12 8NT",
    image: "/Stonar School.jpg?v=3", // Space included
    isSwimSchool: true,
    description: "School pool used for evening and weekend lessons.",
    features: ["Learn to Swim"],
    accessibility: "Standard access.",
    bookingUrl: "https://example.com/iframe-placeholder",
    gallery: []
  }
];

export const TRAINING_COURSES: TrainingCourse[] = [
    // Aquatics (Red)
    { 
        title: "STA Level 2 Swimming Teacher", 
        desc: "The essential qualification to start your career as a swimming teacher. Learn to teach non-swimmers through to improvers.", 
        icon: <Award className="w-6 h-6"/>,
        category: "Aquatics"
    },
    { 
        title: "STA Level 2 Baby and Pre-School Swimming", 
        desc: "Specialise in teaching babies and toddlers with a focus on bonding, confidence, and early water skills.", 
        icon: <Baby className="w-6 h-6"/>,
        category: "Aquatics"
    },
    { 
        title: "STA Level 2 Award in Aquatic Teaching – Disability Swimming", 
        desc: "Gain the skills to teach people with disabilities, focusing on adaptive techniques and inclusivity.", 
        icon: <Heart className="w-6 h-6"/>,
        category: "Aquatics"
    },
    { 
        title: "STA Level 2 Award in Aquacise", 
        desc: "Learn to deliver safe, effective, and fun water-based exercise sessions for various groups.", 
        icon: <Activity className="w-6 h-6"/>,
        category: "Aquatics"
    },
    { 
        title: "STA Aquatic Tutor Status", 
        desc: "The pathway to becoming an STA Tutor, allowing you to train the next generation of teachers.", 
        icon: <GraduationCap className="w-6 h-6"/>,
        category: "Aquatics"
    },

    // Lifesaving (Yellow)
    { 
        title: "STA Level 2 Safety Award for Teachers", 
        desc: "Essential rescue, CPR, and first aid skills required for all swimming teachers.", 
        icon: <Shield className="w-6 h-6"/>,
        category: "Lifesaving"
    },
    { 
        title: "STA Level 2 Pool Emergency Responder", 
        desc: "Training in pool rescue, CPR, and first aid, ideal for smaller pools not requiring full lifeguard cover.", 
        icon: <Zap className="w-6 h-6"/>,
        category: "Lifesaving"
    },
    { 
        title: "STA Level 3 Pool Lifeguard", 
        desc: "The professional qualification for pool lifeguarding, covering supervision, intervention, and rescue.", 
        icon: <UserCheck className="w-6 h-6"/>,
        category: "Lifesaving"
    },

    // Pool Plant (Blue)
    { 
        title: "STA Level 3 Pool Plant Operations", 
        desc: "Comprehensive training on managing pool plant rooms, water quality, and hygiene systems.", 
        icon: <Briefcase className="w-6 h-6"/>,
        category: "Pool Plant"
    },
    { 
        title: "STA Level 2 Pool Water Treatment", 
        desc: "A practical qualification covering the basics of swimming pool water testing and treatment.", 
        icon: <Droplets className="w-6 h-6"/>,
        category: "Pool Plant"
    },
    { 
        title: "STA Level 2 Swimming Pool Water Testing", 
        desc: "Learn how to accurately test swimming pool water to ensure it is safe for use.", 
        icon: <Thermometer className="w-6 h-6"/>,
        category: "Pool Plant"
    },

    // First Aid (Green)
    { 
        title: "Adult and Paediatric Emergency First Aid", 
        desc: "Emergency first aid training covering adults, children, and infants.", 
        icon: <Stethoscope className="w-6 h-6"/>,
        category: "First Aid"
    },
    { 
        title: "Adult and Paediatric First Aid", 
        desc: "Comprehensive first aid course covering a wide range of injuries and illnesses.", 
        icon: <Stethoscope className="w-6 h-6"/>,
        category: "First Aid"
    },
    { 
        title: "Basic Life Support including AED and Management of Anaphylaxis", 
        desc: "Critical training in CPR, using a defibrillator, and managing severe allergic reactions.", 
        icon: <Heart className="w-6 h-6"/>,
        category: "First Aid"
    }
];

export const SWIM_LEVELS: SwimLevel[] = [
    {name: "Starfish", sub: "Baby & Parent", age: "Ages 3 months – 4 1/2 years", desc: "Start your little one’s aquatic journey in a warm, supportive environment designed for bonding and discovery. Our Starfish classes are packed with songs, games, and guided exploration to build early water confidence.", img: ASSETS.swimIcons.starfish, border: "red", cta: "See Availability & Book Online"},
    {name: "Ducklings", sub: "Preschool", age: "Ages 3 – 4.5 years", desc: "Watch your child blossom into an independent swimmer! Ducklings develops true confidence through fun, water-based activities, guiding them toward independent motion.", img: ASSETS.swimIcons.duck, border: "blue", cta: "See Availability & Book Online"},
    {name: "Turtles", sub: "Improvers", age: "Ages 4.5+ or Duckling Graduates", desc: "The Turtles program builds on foundations to teach basic swimming movements, aiming for your child to swim 8 metres of front and back crawl completely unsupported.", img: ASSETS.swimIcons.turtle, border: "green", cta: "See Availability & Book Online"},
    {name: "Jellyfish", sub: "Stroke Development", age: "Turtling Graduates", desc: "This is where swimmers become stylists. Jellyfish is our dedicated stroke development class, designed to teach and refine all four competitive swimming strokes. Beyond just swimming lengths, we introduce exciting aquatic skills like sculling, diving, and somersaults.", img: ASSETS.swimIcons.jellyfish, border: "purple", cta: "See Availability & Book Online"},
    {name: "Dolphin", sub: "Advanced Skills", age: "Jellyfish Graduates", desc: "Refining technique across all four strokes while introducing the exciting world of competitive swimming skills, race starts, turns, and finishes.", img: ASSETS.swimIcons.dolphin, border: "red", cta: "See Availability & Book Online"},
    {name: "Orcas", sub: "Pre-Club Squad", age: "Dolphins Graduates", desc: "For swimmers who love the water and want to go further, Orcas offers advanced training that bridges the gap between lessons and club-level participation.", img: ASSETS.swimIcons.orca, border: "blue", cta: "See Availability & Book Online"}
];