import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(HttpClientModule, FormsModule), // ✅ Needed for HTTP and ngModel
    provideRouter([]),                                  // optional, if using routing
    provideAnimations()                                 // optional, if using animations
  ]
})
.catch(err => console.error(err));
