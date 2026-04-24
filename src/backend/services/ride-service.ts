
import { db } from "@/lib/firebase"; // Assuming firebase is initialized
import { collection, addDoc, getDocs, query, where, orderBy, Timestamp } from "firebase/firestore";

export interface Ride {
  id?: string;
  userId: string;
  pickup: string;
  destination: string;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  fare: string;
  createdAt: any;
  driverId?: string;
}

export const RideService = {
  async createRide(rideData: Omit<Ride, 'id' | 'createdAt' | 'status'>) {
    try {
      const docRef = await addDoc(collection(db, "rides"), {
        ...rideData,
        status: 'pending',
        createdAt: Timestamp.now(),
      });
      return { id: docRef.id, ...rideData };
    } catch (error) {
      console.error("Error creating ride:", error);
      throw error;
    }
  },

  async getRidesByUser(userId: string) {
    try {
      const q = query(
        collection(db, "rides"),
        where("userId", "==", userId),
        orderBy("createdAt", "desc")
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ride));
    } catch (error) {
      console.error("Error fetching rides:", error);
      throw error;
    }
  }
};
