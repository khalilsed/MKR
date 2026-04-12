import { Component, OnInit, OnDestroy, HostListener, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { GuestService, Guest } from './services/guest.service';
import { environment } from '../environments/environment';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  delay: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  animations: [
    trigger('modalAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('400ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1, transform: 'scale(1)' }))
      ]),
      transition(':leave', [
        animate('300ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 0, transform: 'scale(0.9)' }))
      ])
    ])
  ]
})
export class AppComponent implements OnInit, OnDestroy, AfterViewInit {
  title = 'mlek_ingenieur';
  showArabic = true;

  constructor(private guestService: GuestService) {}

  // Scroll
  scrollProgress = 0;
  activeSection = 'home';
  sections = ['home', 'countdown', 'rsvp'];

  // Particles
  particles: Particle[] = [];
  private particleInterval: any;

  // Gallery
  galleryImages = [
    { src: 'assets/img/5otba.jpeg', alt: 'الخطبة', featured: true },
    { src: 'assets/img/alluance.jpeg', alt: 'Alliance', featured: true },
    { src: 'assets/img/photo-1.jpeg', alt: 'Moment 1', featured: false },
    { src: 'assets/img/photo-2.jpeg', alt: 'Moment 2', featured: false },
    { src: 'assets/img/photo-3.jpeg', alt: 'Moment 3', featured: false },
    { src: 'assets/img/photo-4.jpeg', alt: 'Moment 4', featured: false },
    { src: 'assets/img/photo-5.jpeg', alt: 'Moment 5', featured: false },
    { src: 'assets/img/photo-6.jpeg', alt: 'Moment 6', featured: false },
    { src: 'assets/img/photo-7.jpeg', alt: 'Moment 7', featured: false },
    { src: 'assets/img/photo-8.jpeg', alt: 'Moment 8', featured: false },
    { src: 'assets/img/photo-9.jpeg', alt: 'Moment 9', featured: false },
    { src: 'assets/img/photo-10.jpeg', alt: 'Moment 10', featured: false },
    { src: 'assets/img/photo-11.jpeg', alt: 'Moment 11', featured: false },
    { src: 'assets/img/photo-12.jpeg', alt: 'Moment 12', featured: false },
    { src: 'assets/img/photo-13.jpeg', alt: 'Moment 13', featured: false },
    { src: 'assets/img/photo-14.jpeg', alt: 'Moment 14', featured: false },
    { src: 'assets/img/photo-15.jpeg', alt: 'Moment 15', featured: false },
    { src: 'assets/img/photo-16.jpeg', alt: 'Moment 16', featured: false },
    { src: 'assets/img/photo-17.jpeg', alt: 'Moment 17', featured: false },
    { src: 'assets/img/photo-18.jpeg', alt: 'Moment 18', featured: false },
    { src: 'assets/img/photo-19.jpeg', alt: 'Moment 19', featured: false },
    { src: 'assets/img/photo-20.jpeg', alt: 'Moment 20', featured: false },
    { src: 'assets/img/photo-21.jpeg', alt: 'Moment 21', featured: false },
    { src: 'assets/img/photo-22.jpeg', alt: 'Moment 22', featured: false },
    { src: 'assets/img/photo-23.jpeg', alt: 'Moment 23', featured: false },
    { src: 'assets/img/photo-24.jpeg', alt: 'Moment 24', featured: false },
    { src: 'assets/img/photo-25.jpeg', alt: 'Moment 25', featured: false },
    { src: 'assets/img/photo-26.jpeg', alt: 'Moment 26', featured: false },
    { src: 'assets/img/photo-27.jpeg', alt: 'Moment 27', featured: false },
    { src: 'assets/img/photo-28.jpeg', alt: 'Moment 28', featured: false },
    { src: 'assets/img/photo-29.jpeg', alt: 'Moment 29', featured: false },
    { src: 'assets/img/photo-30.jpeg', alt: 'Moment 30', featured: false },
    { src: 'assets/img/photo-31.jpeg', alt: 'Moment 31', featured: false },
    { src: 'assets/img/photo-32.jpeg', alt: 'Moment 32', featured: false },
  ];

  showAllPhotos = false;
  lightboxImage: string | null = null;
  lightboxIndex = 0;

  get displayedImages() {
    return this.showAllPhotos ? this.galleryImages : this.galleryImages.slice(0, 8);
  }

  // Countdown timer
  weddingDate = new Date('2026-06-28T10:00:00');
  countdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  private countdownInterval: any;

  // RSVP Form
  guestName = '';
  showSuccessModal = false;
  
  // Admin
  showAdminPanel = false;
  guestsList: Guest[] = [];
  showPinModal = false;
  pinInput = '';

  // Confirmation Modal
  showConfirmModal = false;
  confirmMessage = '';
  confirmCallback: (() => void) | null = null;

  // Toast Notifications
  toasts: Array<{id: number, message: string, type: 'success' | 'error' | 'info'}> = [];
  private toastIdCounter = 0;

  ngOnInit() {
    this.updateCountdown();
    this.countdownInterval = setInterval(() => this.updateCountdown(), 1000);
    this.generateParticles();
  }

  ngAfterViewInit() {
    this.initScrollReveal();
  }

  ngOnDestroy() {
    clearInterval(this.countdownInterval);
    clearInterval(this.particleInterval);
  }

  generateParticles() {
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: Math.random() * -0.5 - 0.1,
        opacity: Math.random() * 0.6 + 0.2,
        delay: Math.random() * 5
      });
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    // Detect active section — pick the one whose top is closest to 40% of viewport
    const trigger = window.innerHeight * 0.4;
    let closest = this.sections[0];
    let closestDist = Infinity;

    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el) {
        const dist = Math.abs(el.getBoundingClientRect().top - trigger);
        if (dist < closestDist) {
          closestDist = dist;
          closest = id;
        }
      }
    }
    this.activeSection = closest;
  }

  initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  updateCountdown() {
    const now = new Date().getTime();
    const distance = this.weddingDate.getTime() - now;
    this.countdown.days = Math.floor(distance / (1000 * 60 * 60 * 24));
    this.countdown.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    this.countdown.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    this.countdown.seconds = Math.floor((distance % (1000 * 60)) / 1000);
  }

  toggleLanguage() {
    this.showArabic = !this.showArabic;
  }

  scrollToSection(sectionId: string) {
    this.activeSection = sectionId;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  toggleGallery() {
    this.showAllPhotos = !this.showAllPhotos;
  }

  openLightbox(index: number) {
    this.lightboxIndex = index;
    this.lightboxImage = this.galleryImages[index].src;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.lightboxImage = null;
    document.body.style.overflow = '';
  }

  prevImage(event: Event) {
    event.stopPropagation();
    this.lightboxIndex = (this.lightboxIndex - 1 + this.galleryImages.length) % this.galleryImages.length;
    this.lightboxImage = this.galleryImages[this.lightboxIndex].src;
  }

  nextImage(event: Event) {
    event.stopPropagation();
    this.lightboxIndex = (this.lightboxIndex + 1) % this.galleryImages.length;
    this.lightboxImage = this.galleryImages[this.lightboxIndex].src;
  }

  // RSVP Methods
  async submitRSVP() {
    if (this.guestName.trim()) {
      try {
        // console.log('💾 Sauvegarde de l\'invité:', this.guestName);
        // Sauvegarder l'invité dans Firebase
        await this.guestService.addGuest(this.guestName.trim());
        // console.log('✅ Invité sauvegardé avec succès !');
        this.showSuccessModal = true;
        document.body.style.overflow = 'hidden';
      } catch (error) {
        console.error('❌ Erreur lors de l\'ajout de l\'invité:', error);
        this.showToast(
          this.showArabic
            ? 'حدث خطأ أثناء التأكيد. يرجى المحاولة مرة أخرى.'
            : 'Erreur lors de la confirmation. Veuillez réessayer.',
          'error'
        );
      }
    }
  }

  loadGuests() {
    // console.log('📋 Chargement des invités...');
    // S'abonner aux données Firebase en temps réel
    this.guestService.getGuests().subscribe({
      next: (guests) => {
        // console.log('✅ Invités reçus:', guests);
        // Trier par date/heure décroissante (plus récents en premier)
        this.guestsList = guests.sort((a, b) => {
          if (b.timestamp && a.timestamp) {
            return b.timestamp - a.timestamp;
          }
          return 0;
        });
        // console.log(`📊 Total: ${this.guestsList.length} invité(s)`);
      },
      error: (error) => {
        console.error('❌ Erreur lors du chargement des invités:', error);
      }
    });
  }

  toggleAdminPanel() {
    // Demander le code PIN d'abord
    this.showPinModal = true;
    this.pinInput = '';
    document.body.style.overflow = 'hidden';
  }

  verifyPinCode() {
    if (this.pinInput === environment.adminPinCode) {
      // Code correct - ouvrir le panneau admin
      this.showPinModal = false;
      this.showAdminPanel = true;
      this.pinInput = '';
      this.loadGuests();
      this.showToast(
        this.showArabic ? 'مرحبا بك في لوحة الإدارة' : 'Bienvenue dans le panneau admin',
        'success'
      );
    } else {
      // Code incorrect
      this.pinInput = '';
      this.showToast(
        this.showArabic ? 'رمز PIN غير صحيح' : 'Code PIN incorrect',
        'error'
      );
    }
  }

  closePinModal() {
    this.showPinModal = false;
    this.pinInput = '';
    document.body.style.overflow = '';
  }

  closeAdminPanel() {
    this.showAdminPanel = false;
    document.body.style.overflow = '';
  }

  exportToCSV() {
    if (this.guestsList.length === 0) {
      this.showToast(
        this.showArabic ? 'لا يوجد مدعوون للتصدير' : 'Aucun invité à exporter',
        'info'
      );
      return;
    }

    // Créer le contenu CSV
    let csvContent = 'Nom Complet,Date de confirmation,Heure\n';
    this.guestsList.forEach(guest => {
      csvContent += `"${guest.name}","${guest.date}","${guest.time}"\n`;
    });

    // Créer un blob et télécharger
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `invites_mariage_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    this.showToast(
      this.showArabic ? 'تم تصدير القائمة بنجاح!' : 'Liste exportée avec succès !',
      'success'
    );
  }

  async clearAllGuests() {
    this.showConfirmation(
      this.showArabic 
        ? 'هل أنت متأكد من حذف جميع المدعوين؟'
        : 'Êtes-vous sûr de vouloir supprimer tous les invités ?',
      async () => {
        try {
          await this.guestService.clearAllGuests();
          this.showToast(
            this.showArabic 
              ? 'تم حذف جميع المدعوين بنجاح!'
              : 'Tous les invités ont été supprimés avec succès !',
            'success'
          );
        } catch (error) {
          console.error('Erreur lors de la suppression:', error);
          this.showToast(
            this.showArabic
              ? 'حدث خطأ أثناء الحذف. يرجى المحاولة مرة أخرى.'
              : 'Erreur lors de la suppression. Veuillez réessayer.',
            'error'
          );
        }
      }
    );
  }

  // Méthodes pour la modal de confirmation
  showConfirmation(message: string, callback: () => void) {
    this.confirmMessage = message;
    this.confirmCallback = callback;
    this.showConfirmModal = true;
    document.body.style.overflow = 'hidden';
  }

  confirmAction() {
    if (this.confirmCallback) {
      this.confirmCallback();
    }
    this.closeConfirmModal();
  }

  closeConfirmModal() {
    this.showConfirmModal = false;
    this.confirmMessage = '';
    this.confirmCallback = null;
    document.body.style.overflow = '';
  }

  // Méthodes pour les toasts
  showToast(message: string, type: 'success' | 'error' | 'info' = 'info') {
    const id = this.toastIdCounter++;
    this.toasts.push({ id, message, type });
    
    // Auto-supprimer après 4 secondes
    setTimeout(() => {
      this.removeToast(id);
    }, 4000);
  }

  removeToast(id: number) {
    this.toasts = this.toasts.filter(toast => toast.id !== id);
  }

  closeSuccessModal() {
    this.showSuccessModal = false;
    document.body.style.overflow = '';
    // Reset form after closing
    setTimeout(() => {
      this.guestName = '';
    }, 300);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (!this.lightboxImage) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowLeft') this.prevImage(event);
    if (event.key === 'ArrowRight') this.nextImage(event);
  }
}
