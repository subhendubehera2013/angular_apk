import { Component, signal } from '@angular/core';
import { Browser } from '@capacitor/browser';
import { Toast } from '@capacitor/toast';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('capacitor-demo');
  async openGoogle() {
    await Browser.open({ url: 'https://google.com' });
  }

  async showToast() {
    await Toast.show({
      text: 'Hello from APK Native Layer'
    });
  }

  /// interview concept
  openGoogleWeb() {
    window.open('https://google.com');
  }
}
