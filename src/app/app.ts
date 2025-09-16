import { Component, computed, linkedSignal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tache } from './models/tache.model';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})
export class App {
    protected readonly title = signal('demoSignaux');

    // 1. Exemple avec compteur

    /**
     * Un signal esgt une valeur réactive
     * Ici, compteur demarre à 0 et angular réagira automatiquement à ses changements.
     */

    compteur = signal(0);

    incrementer() {
        this.compteur.update(valeur => valeur + 1);
    }

    decrementer() {
        this.compteur.update(valeur => valeur - 1);
    }

    reset() {
        this.compteur.set(0);
    }

    // 2. Exemple computed

    compteurDouble = computed(() => this.compteur() * 2)

    // 3. Exmeple pratique : Gestion de tâches

    taches = signal<Tache[]>([
        { id: 1, titre: 'Découvrir les signaux en Angular', terminee: false },
        { id: 2, titre: 'préparation de cours', terminee: true }
    ])

    basculerEtat(tache: Tache) {
        this.taches.update(liste =>
            liste.map(t =>
                t.id === tache.id ? { ...t, terminee: !t.terminee } : t
            )
        )
    }

    ajouter(titre: string) {
        if (!titre.trim()) return;

        const nouvelles = this.taches();
        const nouvelleTache: Tache = {
            id: Date.now(),
            titre,
            terminee: false
        };

        this.taches.set([...nouvelles, nouvelleTache]);
    }

}
