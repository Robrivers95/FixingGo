import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  GeoPoint,
  QueryConstraint,
  Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import type { ServiceProvider, ServiceCategory, Review } from '../types';

const SERVICES_COLLECTION = 'services';
const REVIEWS_COLLECTION = 'reviews';
const USERS_COLLECTION = 'users';

// Helper to convert Firestore document to ServiceProvider
const docToService = (doc: { id: string; data: () => Record<string, unknown> }): ServiceProvider => {
  const data = doc.data();
  const location = data.location as GeoPoint | undefined;
  return {
    id: doc.id,
    name: data.name as string,
    category: data.category as ServiceCategory,
    address: data.address as string,
    city: data.city as string,
    municipality: data.municipality as string,
    phone: data.phone as string,
    whatsapp: data.whatsapp as string | undefined,
    email: data.email as string | undefined,
    description: data.description as string,
    rating: data.rating as number ?? 0,
    reviewCount: data.reviewCount as number ?? 0,
    isAvailable: data.isAvailable as boolean ?? true,
    isOpen24h: data.isOpen24h as boolean ?? false,
    location: location
      ? { lat: location.latitude, lng: location.longitude }
      : { lat: data.lat as number ?? 0, lng: data.lng as number ?? 0 },
    images: data.images as string[] ?? [],
    createdAt:
      data.createdAt instanceof Timestamp
        ? data.createdAt.toDate()
        : new Date(),
    updatedAt:
      data.updatedAt instanceof Timestamp
        ? data.updatedAt.toDate()
        : new Date(),
    ownerId: data.ownerId as string | undefined,
  };
};

export const getServicesByCity = async (
  city: string,
  category?: ServiceCategory
): Promise<ServiceProvider[]> => {
  const constraints: QueryConstraint[] = [
    where('city', '==', city),
    where('isAvailable', '==', true),
    orderBy('rating', 'desc'),
    limit(50),
  ];

  if (category) {
    constraints.unshift(where('category', '==', category));
  }

  const q = query(collection(db, SERVICES_COLLECTION), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map(docToService);
};

export const getServicesByMunicipality = async (
  municipality: string,
  category?: ServiceCategory
): Promise<ServiceProvider[]> => {
  const constraints: QueryConstraint[] = [
    where('municipality', '==', municipality),
    where('isAvailable', '==', true),
    orderBy('rating', 'desc'),
    limit(50),
  ];

  if (category) {
    constraints.unshift(where('category', '==', category));
  }

  const q = query(collection(db, SERVICES_COLLECTION), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map(docToService);
};

export const getServiceById = async (
  id: string
): Promise<ServiceProvider | null> => {
  const docRef = doc(db, SERVICES_COLLECTION, id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return docToService({ id: docSnap.id, data: () => docSnap.data() });
};

export const getAllServices = async (
  category?: ServiceCategory
): Promise<ServiceProvider[]> => {
  const constraints: QueryConstraint[] = [
    where('isAvailable', '==', true),
    orderBy('rating', 'desc'),
    limit(100),
  ];

  if (category) {
    constraints.unshift(where('category', '==', category));
  }

  const q = query(collection(db, SERVICES_COLLECTION), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map(docToService);
};

export const addService = async (
  service: Omit<ServiceProvider, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> => {
  const docRef = await addDoc(collection(db, SERVICES_COLLECTION), {
    ...service,
    location: new GeoPoint(service.location.lat, service.location.lng),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updateService = async (
  id: string,
  data: Partial<ServiceProvider>
): Promise<void> => {
  const docRef = doc(db, SERVICES_COLLECTION, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const deleteService = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, SERVICES_COLLECTION, id));
};

export const getReviewsByService = async (
  serviceId: string
): Promise<Review[]> => {
  const q = query(
    collection(db, REVIEWS_COLLECTION),
    where('serviceId', '==', serviceId),
    orderBy('createdAt', 'desc'),
    limit(20)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      serviceId: data.serviceId as string,
      userId: data.userId as string,
      userName: data.userName as string,
      rating: data.rating as number,
      comment: data.comment as string,
      createdAt:
        data.createdAt instanceof Timestamp
          ? data.createdAt.toDate()
          : new Date(),
    };
  });
};

export const addReview = async (
  review: Omit<Review, 'id' | 'createdAt'>
): Promise<void> => {
  await addDoc(collection(db, REVIEWS_COLLECTION), {
    ...review,
    createdAt: serverTimestamp(),
  });

  // Update service rating
  const serviceRef = doc(db, SERVICES_COLLECTION, review.serviceId);
  const serviceSnap = await getDoc(serviceRef);
  if (serviceSnap.exists()) {
    const data = serviceSnap.data();
    const currentRating = data.rating ?? 0;
    const currentCount = data.reviewCount ?? 0;
    const newCount = currentCount + 1;
    const newRating = (currentRating * currentCount + review.rating) / newCount;
    await updateDoc(serviceRef, {
      rating: Math.round(newRating * 10) / 10,
      reviewCount: newCount,
    });
  }
};

export const getUserProfile = async (uid: string) => {
  const docRef = doc(db, USERS_COLLECTION, uid);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return docSnap.data();
};

export const updateUserProfile = async (
  uid: string,
  data: Record<string, unknown>
): Promise<void> => {
  const docRef = doc(db, USERS_COLLECTION, uid);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
};
