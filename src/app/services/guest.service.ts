import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Guest {
  name: string;
  date: string;
  time: string;
  timestamp?: any;
}

@Injectable({
  providedIn: 'root'
})
export class GuestService {
  private guestsCollection;

  constructor(private firestore: Firestore) {
    this.guestsCollection = collection(this.firestore, 'wedding-guests');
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
    
    await addDoc(this.guestsCollection, guest);
  }

  // Obtenir tous les invités
  getGuests(): Observable<Guest[]> {
    return collectionData(this.guestsCollection, { idField: 'id' }) as Observable<Guest[]>;
  }

  // Supprimer tous les invités (pour l'admin)
  async clearAllGuests(): Promise<void> {
    // Cette fonction nécessiterait une logique plus complexe
    // Pour simplifier, on peut aussi utiliser la console Firebase
    console.log('Utilisez la console Firebase pour supprimer tous les invités');
  }
}
