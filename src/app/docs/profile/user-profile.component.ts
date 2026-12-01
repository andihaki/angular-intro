import { Component, computed, signal } from "@angular/core";
import { ProfilePhotoComponent } from "./profile-photo";
import { TrialComponent } from "./trial.component";

@Component({
    selector: 'user-profile',
    templateUrl: './user-profile.html',
    styleUrls: ['./user-profile.css'],
    imports: [ProfilePhotoComponent, TrialComponent]
})
export class UserProfileComponent {
    isTrial = signal(false);
    isTrialExpired = signal(false);
    showTrialDuration = computed(() => this.isTrial() && !this.isTrialExpired());

    activeTrial() {
        this.isTrial.set(true);
    }

 }