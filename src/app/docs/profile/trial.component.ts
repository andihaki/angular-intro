import { Component, computed, signal } from "@angular/core";

@Component({
    selector: 'trial',
    standalone: true,
    template: `
        <button (click)="toggleTrial()">{{ isTrial() ? 'Deactivate Trial' : 'Activate Trial' }} </button>
    `
})
export class TrialComponent {
    isTrial = signal(false);
    isTrialExpired = signal(false);
    showTrialDuration = computed(() => this.isTrial() && !this.isTrialExpired());

    toggleTrial() {
        this.isTrial.update(value => !value);
    }

 }