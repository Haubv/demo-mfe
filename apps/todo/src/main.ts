import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { RemoteEntry } from './app/remote-entry/entry';

bootstrapApplication(RemoteEntry, {
  providers: [importProvidersFrom(HttpClientModule)]
});
