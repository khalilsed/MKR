import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, onSnapshot, getDocs, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Guest {
  name: string;
  date: string;
  time: string;
  timestamp?: any;
  id?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GuestService {
  
  constructor(private firestore: Firestore) {
    // console.log('🔥 Firebase Firestore initialisé');
  }

  // Ajouter un invité
  async addGuest(name: string): Promise<void> {
    const now = new Date();
    const guest: Guest = {
      name: name,
      date: now.toLocaleDateString('fr-FR'),
      time: now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      timestamp: now
    };
    
    // console.log('📝 Ajout de l\'invité à Firestore:', guest);
    const guestsCollection = collection(this.firestore, 'wedding-guests');
    const docRef = await addDoc(guestsCollection, guest);
    // console.log('✅ Document ajouté avec ID:', docRef.id);
  }

  // Obtenir tous les invités
  getGuests(): Observable<Guest[]> {
    // console.log('🔍 Récupération des invités depuis Firestore...');
    
    return new Observable(observer => {
      const guestsCollection = collection(this.firestore, 'wedding-guests');
      
      const unsubscribe = onSnapshot(guestsCollection, 
        (snapshot) => {
          const guests: Guest[] = [];
          snapshot.forEach((doc) => {
            guests.push({
              id: doc.id,
              ...doc.data() as Guest
            });
          });
          // console.log('✅ Invités récupérés:', guests.length);
          observer.next(guests);
        },
        (error) => {
          console.error('❌ Erreur Firestore:', error);
          observer.error(error);
        }
      );
      
      // Cleanup function
      return () => unsubscribe();
    });
  }

  // Supprimer tous les invités (pour l'admin)
  async clearAllGuests(): Promise<void> {
    // console.log('🗑️ Suppression de tous les invités...');
    try {
      const guestsCollection = collection(this.firestore, 'wedding-guests');
      const snapshot = await getDocs(guestsCollection);
      
      const deletePromises = snapshot.docs.map(document => 
        deleteDoc(doc(this.firestore, 'wedding-guests', document.id))
      );
      
      await Promise.all(deletePromises);
      // console.log(`✅ ${snapshot.docs.length} invité(s) supprimé(s)`);
    } catch (error) {
      console.error('❌ Erreur lors de la suppression:', error);
      throw error;
    }
  }
}
