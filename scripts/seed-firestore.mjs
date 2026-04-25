/**
 * Firestore Seed Script
 *
 * Run this script to populate Firestore with sample service providers.
 * Usage: node scripts/seed-firestore.mjs
 *
 * Requirements:
 * 1. Install firebase-admin: npm install firebase-admin
 * 2. Download your Firebase service account key from Firebase Console
 *    Project Settings > Service Accounts > Generate new private key
 * 3. Set GOOGLE_APPLICATION_CREDENTIALS env var to the key file path
 *    export GOOGLE_APPLICATION_CREDENTIALS="/path/to/serviceAccountKey.json"
 */

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, GeoPoint, Timestamp } from 'firebase-admin/firestore';

initializeApp({
  credential: cert(process.env.GOOGLE_APPLICATION_CREDENTIALS),
});

const db = getFirestore();

const sampleServices = [
  // Bogotá
  {
    name: 'Taller Mecánico El Camino',
    category: 'taller',
    address: 'Cra 7 #45-23',
    city: 'Bogotá',
    municipality: 'Bogotá D.C.',
    phone: '+573001234567',
    whatsapp: '+573001234567',
    description: 'Especialistas en mecánica general, frenos, suspensión y electricidad automotriz. 15 años de experiencia.',
    rating: 4.5,
    reviewCount: 48,
    isAvailable: true,
    isOpen24h: false,
    location: new GeoPoint(4.6276, -74.0639),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    name: 'Grúas Bogotá Express',
    category: 'grua',
    address: 'Av. NQS #36-15',
    city: 'Bogotá',
    municipality: 'Bogotá D.C.',
    phone: '+573107654321',
    whatsapp: '+573107654321',
    description: 'Servicio de grúa 24 horas. Atendemos toda Bogotá y municipios aledaños. Respuesta en menos de 30 minutos.',
    rating: 4.8,
    reviewCount: 112,
    isAvailable: true,
    isOpen24h: true,
    location: new GeoPoint(4.6097, -74.0817),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    name: 'Vulcanizadora La Rápida',
    category: 'vulcanizadora',
    address: 'Calle 80 #68-42',
    city: 'Bogotá',
    municipality: 'Bogotá D.C.',
    phone: '+573209876543',
    description: 'Cambio de llantas, balanceo, alineación y reparación de pinchazos. Atención inmediata.',
    rating: 4.3,
    reviewCount: 67,
    isAvailable: true,
    isOpen24h: false,
    location: new GeoPoint(4.6834, -74.0899),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    name: 'Taller Automotriz San Jorge',
    category: 'taller',
    address: 'Cra 30 #21-45',
    city: 'Bogotá',
    municipality: 'Bogotá D.C.',
    phone: '+573151234567',
    description: 'Taller especializado en vehículos japoneses y coreanos. Diagnóstico computarizado.',
    rating: 4.6,
    reviewCount: 89,
    isAvailable: true,
    isOpen24h: false,
    location: new GeoPoint(4.6182, -74.0930),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  // Medellín
  {
    name: 'Centro Automotriz Medellín',
    category: 'taller',
    address: 'Cra 80 #33-15',
    city: 'Medellín',
    municipality: 'Medellín',
    phone: '+574604123456',
    whatsapp: '+574604123456',
    description: 'Mecánica general, diagnóstico electrónico y mantenimiento preventivo.',
    rating: 4.4,
    reviewCount: 73,
    isAvailable: true,
    isOpen24h: false,
    location: new GeoPoint(6.2442, -75.5812),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    name: 'Grúas El Paisa 24H',
    category: 'grua',
    address: 'Autopista Norte Km 5',
    city: 'Medellín',
    municipality: 'Medellín',
    phone: '+573106543210',
    description: 'Grúas disponibles las 24 horas. Cubrimos Medellín, Envigado, Itagüí y Bello.',
    rating: 4.7,
    reviewCount: 95,
    isAvailable: true,
    isOpen24h: true,
    location: new GeoPoint(6.2906, -75.5641),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  // Cali
  {
    name: 'Taller El Caleño Motor',
    category: 'taller',
    address: 'Calle 5 #38-22',
    city: 'Cali',
    municipality: 'Cali',
    phone: '+572319876543',
    description: 'Mecánica automotriz general. Especialistas en refrigeración y aires acondicionados.',
    rating: 4.2,
    reviewCount: 44,
    isAvailable: true,
    isOpen24h: false,
    location: new GeoPoint(3.3951, -76.4892),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
  {
    name: 'Vulcanizadora La Autopista',
    category: 'vulcanizadora',
    address: 'Av. Simón Bolívar #25-10',
    city: 'Cali',
    municipality: 'Cali',
    phone: '+573189876543',
    description: 'Vulcanizadora con servicio exprés. Parche, montaje y equilibrado en el momento.',
    rating: 4.0,
    reviewCount: 31,
    isAvailable: true,
    isOpen24h: false,
    location: new GeoPoint(3.4168, -76.4992),
    images: [],
    ownerId: null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  },
];

async function seedFirestore() {
  console.log('🚀 Iniciando seed de Firestore...');

  const servicesRef = db.collection('services');
  const batch = db.batch();

  for (const service of sampleServices) {
    const docRef = servicesRef.doc();
    batch.set(docRef, service);
    console.log(`  + ${service.name} (${service.city})`);
  }

  await batch.commit();
  console.log(`\n✅ ${sampleServices.length} servicios creados exitosamente.`);
}

seedFirestore().catch(console.error);
