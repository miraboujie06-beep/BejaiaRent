import { PrismaClient, PropertyType, UserRole, HostStatus, PropertyStatus, AmenityCategory } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// ============================================
// Seed Database - BejaiaRent.dz
// ============================================

async function main() {
  console.log("🌱 Seeding database...");

  // Créer les équipements de base
  console.log("Creating amenities...");
  const amenities = await createAmenities();

  // Créer l'admin
  console.log("Creating admin user...");
  const admin = await createAdmin();

  // Créer des hôtes de test
  console.log("Creating host users...");
  const hosts = await createHosts();

  // Créer des clients de test
  console.log("Creating client users...");
  const clients = await createClients();

  // Créer des biens de test
  console.log("Creating properties...");
  const properties = await createProperties(hosts, amenities);

  // Créer des réservations de test
  console.log("Creating bookings...");
  await createBookings(clients, properties);

  console.log("✅ Seeding completed!");
}

async function createAmenities() {
  const amenitiesData = [
    // Général
    { name: "Wi-Fi", nameAr: "واي فاي", icon: "Wifi", category: AmenityCategory.GENERAL },
    { name: "Climatisation", nameAr: "تكييف", icon: "Wind", category: AmenityCategory.GENERAL },
    { name: "Chauffage", nameAr: "تدفئة", icon: "Flame", category: AmenityCategory.GENERAL },
    { name: "TV", nameAr: "تلفزيون", icon: "Tv", category: AmenityCategory.ENTERTAINMENT },
    { name: "Parking gratuit", nameAr: "موقف سيارات مجاني", icon: "Car", category: AmenityCategory.GENERAL },
    
    // Cuisine
    { name: "Cuisine équipée", nameAr: "مطبخ مجهز", icon: "ChefHat", category: AmenityCategory.KITCHEN },
    { name: "Réfrigérateur", nameAr: "ثلاجة", icon: "Refrigerator", category: AmenityCategory.KITCHEN },
    { name: "Micro-ondes", nameAr: "ميكروويف", icon: "Microwave", category: AmenityCategory.KITCHEN },
    { name: "Machine à café", nameAr: "آلة قهوة", icon: "Coffee", category: AmenityCategory.KITCHEN },
    
    // Salle de bain
    { name: "Sèche-cheveux", nameAr: "مجفف شعر", icon: "Wind", category: AmenityCategory.BATHROOM },
    { name: "Serviettes", nameAr: "مناشف", icon: "Bath", category: AmenityCategory.BATHROOM },
    { name: "Produits de toilette", nameAr: "منتجات استحمام", icon: "Droplets", category: AmenityCategory.BATHROOM },
    
    // Extérieur
    { name: "Balcon", nameAr: "شرفة", icon: "Square", category: AmenityCategory.OUTDOOR },
    { name: "Terrasse", nameAr: "تراس", icon: "Sun", category: AmenityCategory.OUTDOOR },
    { name: "Jardin", nameAr: "حديقة", icon: "Trees", category: AmenityCategory.OUTDOOR },
    { name: "Piscine", nameAr: "مسبح", icon: "Waves", category: AmenityCategory.OUTDOOR },
    
    // Sécurité
    { name: "Détecteur de fumée", nameAr: "كاشف دخان", icon: "AlertTriangle", category: AmenityCategory.SAFETY },
    { name: "Extincteur", nameAr: "طفاية حريق", icon: "Flame", category: AmenityCategory.SAFETY },
    { name: "Coffre-fort", nameAr: "خزنة", icon: "Lock", category: AmenityCategory.SAFETY },
    
    // Voiture
    { name: "GPS", nameAr: "نظام تحديد المواقع", icon: "MapPin", category: AmenityCategory.CAR_FEATURES },
    { name: "Bluetooth", nameAr: "بلوتوث", icon: "Bluetooth", category: AmenityCategory.CAR_FEATURES },
    { name: "Caméra de recul", nameAr: "كاميرا الرجوع", icon: "Camera", category: AmenityCategory.CAR_FEATURES },
    { name: "Sièges enfant", nameAr: "مقاعد أطفال", icon: "Baby", category: AmenityCategory.CAR_FEATURES },
    { name: "Climatisation", nameAr: "تكييف", icon: "Wind", category: AmenityCategory.CAR_FEATURES },
  ];

  const createdAmenities = [];
  for (const amenity of amenitiesData) {
    const created = await prisma.amenity.upsert({
      where: { name: amenity.name },
      update: {},
      create: amenity,
    });
    createdAmenities.push(created);
  }

  return createdAmenities;
}

async function createAdmin() {
  const hashedPassword = await bcrypt.hash("admin123", 10);
  
  return prisma.user.upsert({
    where: { email: "admin@bejiarent.dz" },
    update: {},
    create: {
      email: "admin@bejiarent.dz",
      name: "Administrateur",
      firstName: "Admin",
      lastName: "BejaiaRent",
      password: hashedPassword,
      role: UserRole.ADMIN,
      hostStatus: HostStatus.VERIFIED,
      emailVerified: new Date(),
      phone: "+213554665899",
      phoneVerified: true,
      city: "Béjaïa",
      wilaya: "Béjaïa",
      preferredLanguage: "fr",
    },
  });
}

async function createHosts() {
  const hostsData = [
    {
      email: "karim.host@email.com",
      name: "Karim Benali",
      firstName: "Karim",
      lastName: "Benali",
      password: "host123",
      phone: "+213555123456",
      city: "Béjaïa",
    },
    {
      email: "amina.host@email.com",
      name: "Amina Moussaoui",
      firstName: "Amina",
      lastName: "Moussaoui",
      password: "host123",
      phone: "+213555789012",
      city: "Tichy",
    },
    {
      email: "youssef.host@email.com",
      name: "Youssef Hamidi",
      firstName: "Youssef",
      lastName: "Hamidi",
      password: "host123",
      phone: "+213555345678",
      city: "Béjaïa",
    },
  ];

  const createdHosts = [];
  for (const host of hostsData) {
    const hashedPassword = await bcrypt.hash(host.password, 10);
    const created = await prisma.user.upsert({
      where: { email: host.email },
      update: {},
      create: {
        ...host,
        password: hashedPassword,
        role: UserRole.HOST,
        hostStatus: HostStatus.VERIFIED,
        emailVerified: new Date(),
        phoneVerified: true,
        wilaya: "Béjaïa",
        preferredLanguage: "fr",
      },
    });
    createdHosts.push(created);
  }

  return createdHosts;
}

async function createClients() {
  const clientsData = [
    {
      email: "client1@email.com",
      name: "Amine Kader",
      firstName: "Amine",
      lastName: "Kader",
      password: "client123",
      phone: "+213555111111",
      city: "Alger",
    },
    {
      email: "client2@email.com",
      name: "Sarah Boudiaf",
      firstName: "Sarah",
      lastName: "Boudiaf",
      password: "client123",
      phone: "+213555222222",
      city: "Oran",
    },
    {
      email: "client3@email.com",
      name: "Mohamed Lamine",
      firstName: "Mohamed",
      lastName: "Lamine",
      password: "client123",
      phone: "+213555333333",
      city: "Constantine",
    },
  ];

  const createdClients = [];
  for (const client of clientsData) {
    const hashedPassword = await bcrypt.hash(client.password, 10);
    const created = await prisma.user.upsert({
      where: { email: client.email },
      update: {},
      create: {
        ...client,
        password: hashedPassword,
        role: UserRole.CLIENT,
        hostStatus: HostStatus.NONE,
        emailVerified: new Date(),
        phoneVerified: true,
        wilaya: client.city,
        preferredLanguage: "fr",
      },
    });
    createdClients.push(created);
  }

  return createdClients;
}

async function createProperties(hosts: any[], amenities: any[]) {
  const propertiesData = [
    // Appartements
    {
      type: PropertyType.APARTMENT,
      title: "Appartement vue mer à Tichy",
      titleAr: "شقة بإطلالة بحرية في تيشي",
      description: "Magnifique appartement avec vue panoramique sur la mer Méditerranée. Entièrement équipé, climatisé, à 5 minutes de la plage. Idéal pour des vacances en famille.",
      descriptionAr: "شقة رائعة بإطلالة بانورامية على البحر الأبيض المتوسط. مجهزة بالكامل، مكيفة، على بعد 5 دقائق من الشاطئ. مثالية لعطلة عائلية.",
      address: "Résidence Les Pins, Tichy",
      city: "Tichy",
      wilaya: "Béjaïa",
      latitude: 36.6667,
      longitude: 5.1667,
      pricePerNight: 4500,
      priceHighSeason: 6000,
      priceLowSeason: 3500,
      cleaningFee: 1500,
      securityDeposit: 10000,
      maxGuests: 4,
      bedrooms: 2,
      beds: 3,
      bathrooms: 1,
      houseRules: "Non-fumeur. Pas de fêtes. Check-in après 14h, check-out avant 11h.",
      instantBooking: true,
      ownerEmail: "karim.host@email.com",
      amenityNames: ["Wi-Fi", "Climatisation", "TV", "Cuisine équipée", "Balcon", "Parking gratuit"],
      photos: [
        { url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800", isPrimary: true },
        { url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", isPrimary: false },
        { url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", isPrimary: false },
      ],
    },
    {
      type: PropertyType.STUDIO,
      title: "Studio moderne en centre-ville",
      titleAr: "استوديو حديث في وسط المدينة",
      description: "Studio entièrement rénové au cœur de Béjaïa. Proche de toutes commodités, restaurants et commerces. Parfait pour un séjour en solo ou en couple.",
      descriptionAr: "استوديو مجدد بالكامل في قلب بجاية. قريب من جميع الخدمات والمطاعم والمحلات. مثالي للإقامة الفردية أو للأزواج.",
      address: "Rue Didouche Mourad, Béjaïa Centre",
      city: "Béjaïa",
      wilaya: "Béjaïa",
      latitude: 36.7514,
      longitude: 5.0556,
      pricePerNight: 2800,
      priceHighSeason: 3500,
      priceLowSeason: 2200,
      cleaningFee: 1000,
      securityDeposit: 5000,
      maxGuests: 2,
      bedrooms: 1,
      beds: 1,
      bathrooms: 1,
      houseRules: "Non-fumeur. Animaux non admis.",
      instantBooking: false,
      ownerEmail: "amina.host@email.com",
      amenityNames: ["Wi-Fi", "Climatisation", "TV", "Cuisine équipée"],
      photos: [
        { url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", isPrimary: true },
        { url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800", isPrimary: false },
      ],
    },
    {
      type: PropertyType.VILLA,
      title: "Villa avec piscine à Sidi-Aïch",
      titleAr: "فيلا مع مسبح في سيدي عيش",
      description: "Superbe villa de 4 chambres avec piscine privée et jardin. Espace barbecue, parking pour 2 voitures. Idéale pour les grandes familles ou groupes d'amis.",
      descriptionAr: "فيلا فاخرة من 4 غرف مع مسبح خاص وحديقة. مساحة شواء، موقف لسيارتين. مثالية للعائلات الكبيرة أو مجموعات الأصدقاء.",
      address: "Lotissement El Djazair, Sidi-Aïch",
      city: "Sidi-Aïch",
      wilaya: "Béjaïa",
      latitude: 36.6167,
      longitude: 4.6833,
      pricePerNight: 12000,
      priceHighSeason: 15000,
      priceLowSeason: 9000,
      cleaningFee: 3000,
      securityDeposit: 30000,
      maxGuests: 10,
      bedrooms: 4,
      beds: 6,
      bathrooms: 3,
      houseRules: "Fêtes autorisées avec accord préalable. Caution obligatoire.",
      instantBooking: true,
      ownerEmail: "youssef.host@email.com",
      amenityNames: ["Wi-Fi", "Climatisation", "TV", "Cuisine équipée", "Piscine", "Jardin", "Parking gratuit"],
      photos: [
        { url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800", isPrimary: true },
        { url: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=800", isPrimary: false },
        { url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800", isPrimary: false },
      ],
    },
    // Voitures
    {
      type: PropertyType.CAR,
      title: "Dacia Logan 2023",
      titleAr: "داسيا لوجان 2023",
      description: "Dacia Logan récente, très bien entretenue. 5 places, coffre spacieux. Idéale pour visiter la région de Béjaïa.",
      descriptionAr: "داسيا لوجان حديثة، محافظ عليها جيداً. 5 مقاعد، صندوق كبير. مثالية لزيارة منطقة بجاية.",
      address: "Béjaïa Centre",
      city: "Béjaïa",
      wilaya: "Béjaïa",
      latitude: 36.7514,
      longitude: 5.0556,
      pricePerNight: 3500,
      priceHighSeason: 4500,
      priceLowSeason: 2800,
      cleaningFee: 500,
      securityDeposit: 20000,
      maxGuests: 5,
      carBrand: "Dacia",
      carModel: "Logan",
      carYear: 2023,
      carTransmission: "MANUAL",
      carFuelType: "DIESEL",
      carSeats: 5,
      carDoors: 4,
      carMileage: 25000,
      carInsuranceIncluded: true,
      houseRules: "Permis de conduire valide obligatoire. Âge minimum 21 ans.",
      instantBooking: true,
      ownerEmail: "karim.host@email.com",
      amenityNames: ["Climatisation", "GPS", "Bluetooth"],
      photos: [
        { url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800", isPrimary: true },
        { url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800", isPrimary: false },
      ],
    },
    {
      type: PropertyType.SUV,
      title: "Hyundai Tucson SUV",
      titleAr: "هيونداي توسان دفع رباعي",
      description: "SUV Hyundai Tucson automatique, 7 places. Parfait pour les familles nombreuses ou les excursions en montagne.",
      descriptionAr: "هيونداي توسان أوتوماتيك، 7 مقاعد. مثالي للعائلات الكبيرة أو الرحلات الجبلية.",
      address: "Aéroport Béjaïa",
      city: "Béjaïa",
      wilaya: "Béjaïa",
      latitude: 36.7114,
      longitude: 5.0556,
      pricePerNight: 7500,
      priceHighSeason: 9000,
      priceLowSeason: 6000,
      cleaningFee: 1000,
      securityDeposit: 50000,
      maxGuests: 7,
      carBrand: "Hyundai",
      carModel: "Tucson",
      carYear: 2022,
      carTransmission: "AUTOMATIC",
      carFuelType: "GASOLINE",
      carSeats: 7,
      carDoors: 5,
      carMileage: 40000,
      carInsuranceIncluded: true,
      houseRules: "Permis de conduire valide obligatoire. Âge minimum 25 ans.",
      instantBooking: true,
      ownerEmail: "youssef.host@email.com",
      amenityNames: ["Climatisation", "GPS", "Bluetooth", "Caméra de recul", "Sièges enfant"],
      photos: [
        { url: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800", isPrimary: true },
        { url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800", isPrimary: false },
      ],
    },
  ];

  const createdProperties = [];
  for (const property of propertiesData) {
    const owner = hosts.find((h) => h.email === property.ownerEmail);
    if (!owner) continue;

    const { ownerEmail, amenityNames, photos, ...propertyData } = property as any;

    const created = await prisma.property.upsert({
      where: { 
        id: propertyData.title.replace(/\s+/g, "-").toLowerCase(),
      },
      update: {},
      create: {
        ...propertyData,
        id: propertyData.title.replace(/\s+/g, "-").toLowerCase() + "-" + Math.random().toString(36).substr(2, 9),
        ownerId: owner.id,
        status: PropertyStatus.ACTIVE,
        photos: {
          create: photos,
        },
        amenities: {
          connect: amenities
            .filter((a) => amenityNames.includes(a.name))
            .map((a) => ({ id: a.id })),
        },
      },
    });
    createdProperties.push(created);
  }

  return createdProperties;
}

async function createBookings(clients: any[], properties: any[]) {
  const bookingsData = [
    {
      clientEmail: "client1@email.com",
      propertyId: properties[0].id,
      checkIn: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Dans 7 jours
      checkOut: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 3 nuits
      guests: 2,
      status: "CONFIRMED",
    },
    {
      clientEmail: "client2@email.com",
      propertyId: properties[1].id,
      checkIn: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      checkOut: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000),
      guests: 2,
      status: "PENDING",
    },
  ];

  for (const booking of bookingsData) {
    const client = clients.find((c) => c.email === booking.clientEmail);
    const property = properties.find((p) => p.id === booking.propertyId);
    if (!client || !property) continue;

    const nights = Math.ceil(
      (booking.checkOut.getTime() - booking.checkIn.getTime()) / (1000 * 60 * 60 * 24)
    );
    const subtotal = nights * property.pricePerNight;
    const platformCommission = subtotal * 0.15;
    const hostEarnings = subtotal * 0.85;
    const totalAmount = subtotal + (property.cleaningFee || 0) + platformCommission;

    await prisma.booking.create({
      data: {
        propertyId: booking.propertyId,
        userId: client.id,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        nights,
        guests: booking.guests,
        guestDetails: { adults: booking.guests, children: 0, infants: 0 },
        pricePerNight: property.pricePerNight,
        subtotal,
        cleaningFee: property.cleaningFee || 0,
        securityDeposit: property.securityDeposit || 0,
        serviceFee: platformCommission,
        totalAmount,
        platformCommission,
        hostEarnings,
        status: booking.status as any,
        bookingType: "INSTANT",
      },
    });
  }
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
